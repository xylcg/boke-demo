<template>
  <div class="card h-100 shadow-sm">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title text-truncate" style="max-width: 80%;">
          <router-link :to="{ name: 'BlogDetail', params: { id: blog.id } }" class="text-decoration-none text-primary">
            {{ blog.title }}
          </router-link>
        </h5>
        <span class="badge bg-secondary">{{ blog.category }}</span>
      </div>
      <p class="card-text text-muted line-clamp-2" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
        {{ blog.summary || blog.content.slice(0, 100) + '...' }}
      </p>
    </div>
    <div class="card-footer bg-transparent d-flex justify-content-between align-items-center">
      <div class="d-flex align-items-center">
        <i class="bi bi-person me-1"></i>
        <small class="text-muted">{{ blog.author }}</small>
        <span class="mx-2">|</span>
        <i class="bi bi-calendar me-1"></i>
        <small class="text-muted">{{ blog.publishDate }}</small>
        <span class="mx-2">|</span>
        <i class="bi bi-eye me-1"></i>
        <small class="text-muted">{{ blog.views }}</small>
      </div>
      <div v-if="isLogin">
        <button 
          class="btn btn-sm btn-outline-warning me-1"
          @click="$emit('editBlog', blog)"
          data-bs-toggle="modal"
          data-bs-target="#blogFormModal"
        >
          <i class="bi bi-pencil"></i> 编辑
        </button>
        <button 
          class="btn btn-sm btn-outline-danger"
          @click="$emit('deleteBlog', blog.id)"
        >
          <i class="bi bi-trash"></i> 删除
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 定义Props
const props = defineProps({
  blog: {
    type: Object,
    required: true,
    default: () => ({
      id: '',
      title: '',
      content: '',
      summary: '',
      category: '',
      author: '',
      publishDate: '',
      views: 0
    })
  },
  isLogin: {
    type: Boolean,
    default: false
  }
})

// 定义Emit事件
defineEmits(['editBlog', 'deleteBlog'])
</script>

<style scoped>
.card-title a:hover {
  color: #0a58ca !important;
  text-decoration: underline !important;
}
</style>