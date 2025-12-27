<template>
  <div class="container mt-4 mb-6">
    <!-- 轮播图 -->
    <div class="row mb-6">
      <div class="col-12">
        <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
          <div class="carousel-inner rounded-3 shadow">
            <div class="carousel-item active" data-bs-interval="5000">
              <img src="https://picsum.photos/1200/400?random=1" class="d-block w-100" alt="热门文章1" style="height: 400px; object-fit: cover;">
              <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-bottom">
                <h5>Vue 3 现代化开发实战</h5>
                <p>掌握 Composition API，打造高效可维护的前端项目</p>
              </div>
            </div>
            <div class="carousel-item" data-bs-interval="5000">
              <img src="https://picsum.photos/1200/400?random=2" class="d-block w-100" alt="热门文章2" style="height: 400px; object-fit: cover;">
              <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-bottom">
                <h5>Bootstrap 5 响应式布局技巧</h5>
                <p>快速搭建适配手机、平板、桌面的美观网页</p>
              </div>
            </div>
            <div class="carousel-item" data-bs-interval="5000">
              <img src="https://picsum.photos/1200/400?random=3" class="d-block w-100" alt="热门文章3" style="height: 400px; object-fit: cover;">
              <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-bottom">
                <h5>前端性能优化全攻略</h5>
                <p>让你的网页加载更快、运行更流畅</p>
              </div>
            </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 分类筛选 -->
    <div class="row mb-4">
      <div class="col-12">
        <div class="d-flex flex-wrap gap-2">
          <button 
            class="btn btn-sm" 
            :class="currentCategory === '' ? 'btn-primary' : 'btn-outline-primary'"
            @click="handleCategoryChange('')"
          >
            全部
          </button>
          <button 
            class="btn btn-sm" 
            :class="currentCategory === '前端' ? 'btn-primary' : 'btn-outline-primary'"
            @click="handleCategoryChange('前端')"
          >
            前端
          </button>
          <button 
            class="btn btn-sm" 
            :class="currentCategory === '后端' ? 'btn-primary' : 'btn-outline-primary'"
            @click="handleCategoryChange('后端')"
          >
            后端
          </button>
          <button 
            class="btn btn-sm" 
            :class="currentCategory === '工具' ? 'btn-primary' : 'btn-outline-primary'"
            @click="handleCategoryChange('工具')"
          >
            工具
          </button>
          <button 
            class="btn btn-sm" 
            :class="currentCategory === '其他' ? 'btn-primary' : 'btn-outline-primary'"
            @click="handleCategoryChange('其他')"
          >
            其他
          </button>
        </div>
      </div>
    </div>

    <!-- 文章列表 -->
    <div class="row">
      <!-- 无结果提示 -->
      <div v-if="paginatedBlogs.length === 0" class="col-12 text-center py-8">
        <div class="card bg-light border-0">
          <div class="card-body">
            <i class="bi bi-search-none fs-1 text-muted"></i>
            <h5 class="card-title mt-3 text-muted">未找到相关文章</h5>
            <p class="card-text text-muted">请尝试更换搜索关键词或分类</p>
          </div>
        </div>
      </div>

      <!-- 文章卡片 -->
      <div v-else class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" v-for="blog in paginatedBlogs" :key="blog.id">
        <BlogCard 
          :blog="blog" 
          :isLogin="isLogin"
          @editBlog="handleEditBlog"
          @deleteBlog="handleDeleteBlog"
        />
      </div>
    </div>

    <!-- 分页组件 -->
    <div v-if="filteredBlogs.length > 0" class="row mt-4">
      <div class="col-12 d-flex justify-content-center">
        <nav aria-label="Page navigation">
          <ul class="pagination">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <button class="page-link" @click="handlePageChange(currentPage - 1)">
                上一页
              </button>
            </li>
            <li class="page-item" :class="{ active: page === currentPage }" v-for="page in totalPages" :key="page">
              <button class="page-link" @click="handlePageChange(page)">
                {{ page }}
              </button>
            </li>
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <button class="page-link" @click="handlePageChange(currentPage + 1)">
                下一页
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { storage } from '@/utils/storage'
import BlogCard from '@/components/BlogCard.vue'

// 响应式数据
const isLogin = ref(false)
const currentUser = ref({})
const blogList = ref([])
const searchKeyword = ref('')
const currentCategory = ref('')
const currentPage = ref(1)
const pageSize = ref(6)

// 初始化
onMounted(() => {
  loadBlogList()
  loadUserStatus()
  // 监听全局搜索关键词
  if (window.$searchKeyword) {
    searchKeyword.value = window.$searchKeyword
    window.$searchKeyword = ''
  }
})

// 监听登录状态变化
watch(() => isLogin.value, () => loadUserStatus())

// 加载博客列表
const loadBlogList = () => {
  blogList.value = storage.get('blogList') || []
}

// 加载用户登录状态
const loadUserStatus = () => {
  const user = storage.get('currentUser')
  isLogin.value = !!user
  currentUser.value = user || {}
}

// 分类切换
const handleCategoryChange = (category) => {
  currentCategory.value = category
  currentPage.value = 1
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 筛选博客
const filteredBlogs = computed(() => {
  return blogList.value.filter(blog => {
    const categoryMatch = currentCategory.value === '' || blog.category === currentCategory.value
    const searchMatch = searchKeyword.value === '' 
      ? true 
      : blog.title.toLowerCase().includes(searchKeyword.value.toLowerCase()) 
        || blog.content.toLowerCase().includes(searchKeyword.value.toLowerCase())
    return categoryMatch && searchMatch
  })
})

// 分页计算
const totalPages = computed(() => Math.ceil(filteredBlogs.value.length / pageSize.value))
const paginatedBlogs = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredBlogs.value.slice(start, start + pageSize.value)
})

// 分页切换
const handlePageChange = (page) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 事件派发（给父组件/App.vue）
const handleEditBlog = (blog) => {
  emit('editBlog', blog)
}
const handleDeleteBlog = (blogId) => {
  emit('deleteBlog', blogId)
  loadBlogList() // 重新加载列表
}

// 定义emit
const emit = defineEmits(['editBlog', 'deleteBlog'])
</script>