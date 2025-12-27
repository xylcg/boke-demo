<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow">
    <div class="container">
      <!-- Logo -->
      <router-link class="navbar-brand" to="/">
        <i class="bi bi-book-half me-2"></i>
        我的个人博客
      </router-link>

      <!-- 折叠按钮 -->
      <button 
        class="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav" 
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- 导航内容 -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <!-- 导航链接 -->
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link active" aria-current="page" to="/">
              <i class="bi bi-house me-1"></i> 首页
            </router-link>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#!" disabled>
              <i class="bi bi-collection me-1"></i> 文章分类
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#!" disabled>
              <i class="bi bi-person me-1"></i> 关于我
            </a>
          </li>
        </ul>

        <!-- 搜索框 -->
        <div class="d-flex align-items-center me-3" style="max-width: 300px;">
          <div class="input-group input-group-sm">
            <input 
              type="text" 
              class="form-control" 
              placeholder="搜索文章标题/内容..." 
              v-model="searchKeyword"
              @input="$emit('searchBlog', searchKeyword)"
            >
            <button class="btn btn-light" type="button" @click="$emit('searchBlog', searchKeyword)">
              <i class="bi bi-search"></i>
            </button>
          </div>
        </div>

        <!-- 功能按钮 -->
        <div class="d-flex align-items-center gap-2">
          <!-- 新建文章按钮（仅登录可见） -->
          <button 
            v-if="isLogin" 
            class="btn btn-sm btn-light"
            data-bs-toggle="modal"
            data-bs-target="#blogFormModal"
            @click="$emit('resetBlogForm')"
          >
            <i class="bi bi-file-plus me-1"></i> 新建文章
          </button>

          <!-- 登录/用户信息 -->
          <div v-if="isLogin" class="dropdown">
            <button 
              class="btn btn-sm btn-outline-light dropdown-toggle" 
              type="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              <i class="bi bi-person-circle me-1"></i>
              {{ currentUser.nickname }}
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <button class="dropdown-item" @click="handleLogout">
                  <i class="bi bi-box-arrow-right me-1"></i> 退出登录
                </button>
              </li>
            </ul>
          </div>

          <button 
            v-else 
            class="btn btn-sm btn-outline-light"
            data-bs-toggle="modal"
            data-bs-target="#loginModal"
          >
            <i class="bi bi-box-arrow-in-right me-1"></i> 登录
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { storage } from '@/utils/storage'

// 定义Props
const props = defineProps({
  isLogin: {
    type: Boolean,
    default: false
  },
  currentUser: {
    type: Object,
    default: () => ({})
  }
})

// 定义Emit事件
const emit = defineEmits(['searchBlog', 'logout', 'resetBlogForm'])

// 搜索关键词
const searchKeyword = ref('')

// 处理退出登录
const handleLogout = () => {
  // 清除当前用户状态
  storage.remove('currentUser')
  emit('logout')
  emit('showToast', {
    type: 'info',
    title: '退出成功',
    message: '您已安全退出登录！'
  })
}
</script>