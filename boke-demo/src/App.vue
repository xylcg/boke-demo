<template>
  <div id="app">
    <!-- 导航栏 -->
    <NavBar 
      :isLogin="isLogin"
      :currentUser="currentUser"
      @searchBlog="handleSearchBlog"
      @logout="handleLogout"
      @resetBlogForm="handleResetBlogForm"
      @showToast="showToast"
    />

    <!-- 路由视图容器 -->
    <router-view 
      @editBlog="handleEditBlog"
      @deleteBlog="handleDeleteBlog"
      @loginSuccess="handleLoginSuccess"
    />

    <!-- 全局公共组件 -->
    <BlogForm 
      :isEdit="isEditMode"
      :editBlog="editBlogData"
      @saveBlog="handleSaveBlog"
      @resetForm="handleResetBlogForm"
    />
    <LoginModal 
      @loginSuccess="handleLoginSuccess"
      @showToast="showToast"
    />
    <Toast 
      :show="toastConfig.show"
      :message="toastConfig.message"
      :type="toastConfig.type"
      :title="toastConfig.title"
    />
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storage, initBlogData } from '@/utils/storage'
import NavBar from '@/components/NavBar.vue'
import BlogForm from '@/components/BlogForm.vue'
import LoginModal from '@/components/LoginModal.vue'
import Toast from '@/components/Toast.vue'
import Footer from '@/components/Footer.vue'

// 全局响应式数据
const isLogin = ref(false)
const currentUser = ref({})
const isEditMode = ref(false)
const editBlogData = ref({})
const toastConfig = ref({
  show: false,
  message: '',
  type: 'info',
  title: '提示'
})

// 初始化
onMounted(() => {
  initBlogData()
  loadUserStatus()
})

// 加载用户登录状态
const loadUserStatus = () => {
  const user = storage.get('currentUser')
  if (user) {
    isLogin.value = true
    currentUser.value = user
  } else {
    isLogin.value = false
    currentUser.value = {}
  }
}

// 全局事件处理
const handleSearchBlog = (keyword) => {
  // 触发首页搜索（通过路由传参/全局事件总线，此处简化）
  window.$searchKeyword = keyword
}

const handleLogout = () => {
  storage.remove('currentUser')
  isLogin.value = false
  currentUser.value = {}
  showToast('success', '退出成功', '已安全退出登录！')
}

const handleResetBlogForm = () => {
  isEditMode.value = false
  editBlogData.value = {}
}

const handleEditBlog = (blog) => {
  isEditMode.value = true
  editBlogData.value = { ...blog }
}

const handleDeleteBlog = (blogId) => {
  const blogList = storage.get('blogList') || []
  const newBlogList = blogList.filter(blog => blog.id !== blogId)
  storage.set('blogList', newBlogList)
  showToast('success', '删除成功', '文章已成功删除！')
}

const handleSaveBlog = (blog) => {
  const blogList = storage.get('blogList') || []
  if (isEditMode.value) {
    const index = blogList.findIndex(b => b.id === blog.id)
    if (index !== -1) blogList[index] = blog
    showToast('success', '更新成功', '文章已成功更新！')
  } else {
    blogList.unshift(blog)
    showToast('success', '创建成功', '文章已成功创建！')
  }
  storage.set('blogList', blogList)
  isEditMode.value = false
  editBlogData.value = {}
}

const handleLoginSuccess = (user) => {
  storage.set('currentUser', user)
  isLogin.value = true
  currentUser.value = user
  showToast('success', '登录成功', `欢迎回来，${user.nickname}！`)
}

const showToast = (type, title, message) => {
  toastConfig.value = { show: true, type, title, message }
  setTimeout(() => toastConfig.value.show = false, 3000)
}
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background-color: #f8f9fa;
}

/* 博客内容样式优化 */
.blog-content {
  line-height: 1.8;
  font-size: 16px;
}

.blog-content p {
  margin-bottom: 1rem;
}

/* 评论列表样式优化 */
.comment-list .card {
  border: none;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.05);
}
</style>