<template>
  <div class="container mt-4 mb-6">
    <!-- 返回按钮 -->
    <div class="mb-4">
      <router-link to="/" class="btn btn-outline-primary btn-sm">
        <i class="bi bi-arrow-left me-1"></i> 返回首页
      </router-link>
    </div>

    <!-- 文章详情 -->
    <div v-if="currentBlog" class="row justify-content-center">
      <div class="col-12 col-md-10 col-lg-8">
        <div class="card shadow-sm">
          <div class="card-header bg-light">
            <div class="d-flex justify-content-between align-items-center flex-wrap">
              <span class="badge bg-secondary">{{ currentBlog.category }}</span>
              <div class="d-flex align-items-center gap-3 mt-2 mt-md-0">
                <div>
                  <i class="bi bi-person me-1"></i>
                  <small class="text-muted">{{ currentBlog.author }}</small>
                </div>
                <div>
                  <i class="bi bi-calendar me-1"></i>
                  <small class="text-muted">{{ currentBlog.publishDate }}</small>
                </div>
                <div>
                  <i class="bi bi-eye me-1"></i>
                  <small class="text-muted">{{ currentBlog.views }}</small>
                </div>
              </div>
            </div>
          </div>
          <div class="card-body">
            <h1 class="card-title mb-4">{{ currentBlog.title }}</h1>
            <div class="card-text mb-4">
              <p class="text-muted fst-italic">{{ currentBlog.summary }}</p>
              <hr>
              <div class="blog-content" v-html="formatContent(currentBlog.content)"></div>
            </div>
          </div>
          <div class="card-footer bg-transparent d-flex justify-content-between">
            <div v-if="isLogin">
              <button 
                class="btn btn-sm btn-outline-warning me-2"
                @click="handleEditBlog"
                data-bs-toggle="modal"
                data-bs-target="#blogFormModal"
              >
                <i class="bi bi-pencil"></i> 编辑文章
              </button>
              <button 
                class="btn btn-sm btn-outline-danger"
                @click="handleDeleteBlog"
              >
                <i class="bi bi-trash"></i> 删除文章
              </button>
            </div>
            <div>
              <button class="btn btn-sm btn-outline-primary" @click="handleLike">
                <i class="bi" :class="isLiked ? 'bi-heart-fill text-danger' : 'bi-heart'"></i>
                <span class="ms-1">{{ likeCount }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- 评论区 -->
        <div class="card shadow-sm mt-4">
          <div class="card-header bg-light">
            <h5 class="mb-0">
              <i class="bi bi-chat-dots me-1"></i> 评论区
            </h5>
          </div>
          <div class="card-body">
            <!-- 评论输入框 -->
            <div v-if="isLogin" class="mb-4">
              <textarea 
                class="form-control mb-2" 
                rows="3" 
                v-model="commentContent"
                placeholder="请输入你的评论..."
              ></textarea>
              <button class="btn btn-primary btn-sm" @click="handleAddComment">
                <i class="bi bi-send me-1"></i> 提交评论
              </button>
            </div>
            <div v-else class="mb-4 text-center text-muted">
              <small>请<a href="#!" data-bs-toggle="modal" data-bs-target="#loginModal">登录</a>后发表评论</small>
            </div>

            <!-- 评论列表 -->
            <div v-if="commentList.length > 0" class="comment-list">
              <div class="card mb-3" v-for="comment in commentList" :key="comment.id">
                <div class="card-body p-3">
                  <div class="d-flex justify-content-between align-items-start mb-2">
                    <h6 class="card-title mb-0">{{ comment.nickname }}</h6>
                    <small class="text-muted">{{ comment.createTime }}</small>
                  </div>
                  <p class="card-text mb-0">{{ comment.content }}</p>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-muted py-3">
              <small>暂无评论，快来抢占沙发吧！</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 文章不存在提示 -->
    <div v-else class="col-12 text-center py-8">
      <div class="card bg-light border-0">
        <div class="card-body">
          <i class="bi bi-file-earmark-x fs-1 text-muted"></i>
          <h5 class="card-title mt-3 text-muted">文章不存在</h5>
          <p class="card-text text-muted">该文章可能已被删除或不存在，请返回首页查看其他文章</p>
          <router-link to="/" class="btn btn-primary btn-sm">
            <i class="bi bi-house me-1"></i> 返回首页
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storage } from '@/utils/storage'

// 路由实例
const router = useRouter()
const route = useRoute()

// 响应式数据
const currentBlog = ref(null)
const isLogin = ref(false)
const currentUser = ref({})
const blogList = ref([])
const commentContent = ref('')
const commentList = ref([])
const isLiked = ref(false)
const likeCount = ref(0)

// 初始化
onMounted(() => {
  loadBlogList()
  loadUserStatus()
  loadBlogDetail()
  loadLikeStatus()
  loadCommentList()
})

// 销毁前更新阅读量
onUnmounted(() => {
  if (currentBlog.value) {
    currentBlog.value.views += 1
    blogList.value = blogList.value.map(b => b.id === currentBlog.value.id ? currentBlog.value : b)
    storage.set('blogList', blogList.value)
  }
})

// 加载博客列表
const loadBlogList = () => {
  blogList.value = storage.get('blogList') || []
}

// 加载用户状态
const loadUserStatus = () => {
  const user = storage.get('currentUser')
  isLogin.value = !!user
  currentUser.value = user || {}
}

// 加载文章详情
const loadBlogDetail = () => {
  const blogId = route.params.id
  currentBlog.value = blogList.value.find(b => b.id === blogId) || null
}

// 加载点赞状态
const loadLikeStatus = () => {
  if (!currentBlog.value) return
  const likeKey = `blog_like_${currentBlog.value.id}`
  const likeData = storage.get(likeKey) || { isLiked: false, count: 0 }
  isLiked.value = likeData.isLiked
  likeCount.value = likeData.count
}

// 加载评论列表
const loadCommentList = () => {
  if (!currentBlog.value) return
  const commentKey = `blog_comment_${currentBlog.value.id}`
  commentList.value = storage.get(commentKey) || []
}

// 格式化文章内容（换行）
const formatContent = (content) => content.replace(/\n/g, '<br>')

// 编辑文章（派发事件给App.vue）
const handleEditBlog = () => {
  emit('editBlog', currentBlog.value)
}

// 删除文章
const handleDeleteBlog = () => {
  if (!confirm('确定要删除这篇文章吗？删除后无法恢复！')) return
  blogList.value = blogList.value.filter(b => b.id !== currentBlog.value.id)
  storage.set('blogList', blogList.value)
  // 删除点赞和评论数据
  storage.remove(`blog_like_${currentBlog.value.id}`)
  storage.remove(`blog_comment_${currentBlog.value.id}`)
  // 提示并返回首页
  emit('showToast', 'success', '删除成功', '文章已成功删除！')
  setTimeout(() => router.push('/'), 1500)
}

// 点赞功能
const handleLike = () => {
  if (!currentBlog.value) return
  const likeKey = `blog_like_${currentBlog.value.id}`
  const likeData = { isLiked: !isLiked.value, count: isLiked.value ? likeCount.value - 1 : likeCount.value + 1 }
  storage.set(likeKey, likeData)
  isLiked.value = likeData.isLiked
  likeCount.value = likeData.count
}

// 提交评论
const handleAddComment = () => {
  if (!commentContent.value.trim()) {
    emit('showToast', 'error', '提交失败', '评论内容不能为空！')
    return
  }
  const comment = {
    id: Date.now().toString(),
    nickname: currentUser.value.nickname,
    content: commentContent.value.trim(),
    createTime: new Date().toISOString().split('T')[0]
  }
  commentList.value.unshift(comment)
  storage.set(`blog_comment_${currentBlog.value.id}`, commentList.value)
  commentContent.value = ''
  emit('showToast', 'success', '提交成功', '评论已成功发表！')
}

// 定义emit
const emit = defineEmits(['editBlog', 'deleteBlog', 'showToast', 'loginSuccess'])
</script>