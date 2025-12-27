<template>
  <!-- 文章表单弹窗 -->
  <div class="modal fade" id="blogFormModal" tabindex="-1" aria-labelledby="blogFormModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="blogFormModalLabel">
            <i class="bi" :class="isEdit ? 'bi-pencil-square' : 'bi-file-plus'"></i>
            {{ isEdit ? '编辑文章' : '新建文章' }}
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleSubmit">
            <div class="row mb-3">
              <div class="col-md-8">
                <label for="blogTitle" class="form-label">文章标题 <span class="text-danger">*</span></label>
                <input 
                  type="text" 
                  class="form-control" 
                  id="blogTitle" 
                  v-model="blogForm.title"
                  :class="{'is-invalid': validateStatus.title}"
                  placeholder="请输入文章标题"
                >
                <div class="invalid-feedback" v-if="validateStatus.title">
                  文章标题不能为空
                </div>
              </div>
              <div class="col-md-4">
                <label for="blogCategory" class="form-label">文章分类 <span class="text-danger">*</span></label>
                <select 
                  class="form-select" 
                  id="blogCategory" 
                  v-model="blogForm.category"
                  :class="{'is-invalid': validateStatus.category}"
                >
                  <option value="">请选择分类</option>
                  <option value="前端">前端</option>
                  <option value="后端">后端</option>
                  <option value="工具">工具</option>
                  <option value="其他">其他</option>
                </select>
                <div class="invalid-feedback" v-if="validateStatus.category">
                  请选择文章分类
                </div>
              </div>
            </div>
            <div class="row mb-3">
              <div class="col-md-6">
                <label for="blogAuthor" class="form-label">作者 <span class="text-danger">*</span></label>
                <input 
                  type="text" 
                  class="form-control" 
                  id="blogAuthor" 
                  v-model="blogForm.author"
                  :class="{'is-invalid': validateStatus.author}"
                  placeholder="请输入作者名称"
                >
                <div class="invalid-feedback" v-if="validateStatus.author">
                  作者名称不能为空
                </div>
              </div>
              <div class="col-md-6">
                <label for="blogPublishDate" class="form-label">发布日期 <span class="text-danger">*</span></label>
                <input 
                  type="date" 
                  class="form-control" 
                  id="blogPublishDate" 
                  v-model="blogForm.publishDate"
                  :class="{'is-invalid': validateStatus.publishDate}"
                >
                <div class="invalid-feedback" v-if="validateStatus.publishDate">
                  请选择发布日期
                </div>
              </div>
            </div>
            <div class="mb-3">
              <label for="blogContent" class="form-label">文章内容 <span class="text-danger">*</span></label>
              <textarea 
                class="form-control" 
                id="blogContent" 
                rows="8" 
                v-model="blogForm.content"
                :class="{'is-invalid': validateStatus.content}"
                placeholder="请输入文章详细内容"
              ></textarea>
              <div class="invalid-feedback" v-if="validateStatus.content">
                文章内容不能为空
              </div>
            </div>
            <div class="mb-3">
              <label for="blogSummary" class="form-label">文章摘要</label>
              <textarea 
                class="form-control" 
                id="blogSummary" 
                rows="2" 
                v-model="blogForm.summary"
                placeholder="请输入文章摘要（可选，不填则自动截取内容前100字）"
              ></textarea>
            </div>
            <div class="d-flex justify-content-end gap-2">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                取消
              </button>
              <button type="submit" class="btn btn-primary">
                <i class="bi bi-save"></i> {{ isEdit ? '更新文章' : '创建文章' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'

// 定义Props
const props = defineProps({
  isEdit: {
    type: Boolean,
    default: false
  },
  editBlog: {
    type: Object,
    default: () => ({})
  }
})

// 定义Emit事件
const emit = defineEmits(['saveBlog', 'resetForm'])

// 文章表单
const blogForm = reactive({
  id: '',
  title: '',
  category: '',
  author: '',
  publishDate: '',
  content: '',
  summary: '',
  views: 0
})

// 验证状态
const validateStatus = reactive({
  title: false,
  category: false,
  author: false,
  publishDate: false,
  content: false
})

// 🔴 核心修复：先定义重置函数，再定义watch
const resetBlogForm = () => {
  blogForm.id = ''
  blogForm.title = ''
  blogForm.category = ''
  blogForm.author = ''
  blogForm.publishDate = new Date().toISOString().split('T')[0]
  blogForm.content = ''
  blogForm.summary = ''
  blogForm.views = 0

  // 重置验证状态
  Object.keys(validateStatus).forEach(key => {
    validateStatus[key] = false
  })

  // 触发重置事件
  emit('resetForm')
}

// 初始化表单
onMounted(() => {
  // 设置默认日期为今天
  if (!blogForm.publishDate) {
    blogForm.publishDate = new Date().toISOString().split('T')[0]
  }
})

// 🔴 修复：watch 移到 resetBlogForm 定义之后
watch(() => props.isEdit, (newIsEdit) => {
  if (newIsEdit && props.editBlog.id) {
    // 复制编辑文章的数据到表单
    Object.assign(blogForm, props.editBlog)
  } else {
    // 重置表单（此时函数已定义，不会报错）
    resetBlogForm()
  }
}, { immediate: true, deep: true })

// 处理表单提交
const handleSubmit = () => {
  // 表单验证
  let isValid = true
  validateStatus.title = !blogForm.title.trim()
  validateStatus.category = !blogForm.category.trim()
  validateStatus.author = !blogForm.author.trim()
  validateStatus.publishDate = !blogForm.publishDate.trim()
  validateStatus.content = !blogForm.content.trim()

  if (
    validateStatus.title ||
    validateStatus.category ||
    validateStatus.author ||
    validateStatus.publishDate ||
    validateStatus.content
  ) {
    isValid = false
  }

  if (!isValid) return

  // 处理摘要（如果未填写则截取内容前100字）
  if (!blogForm.summary.trim()) {
    blogForm.summary = blogForm.content.trim().slice(0, 100) + '...'
  }

  // 处理阅读量（新建文章默认0，编辑文章保留原有阅读量）
  if (!props.isEdit) {
    blogForm.views = 0
    // 生成唯一ID（时间戳）
    blogForm.id = Date.now().toString()
  }

  // 触发保存事件
  emit('saveBlog', { ...blogForm })

  // 关闭弹窗并重置表单
  const modal = document.getElementById('blogFormModal')
  const bootstrapModal = window.bootstrap.Modal.getInstance(modal)
  if (bootstrapModal) {
    bootstrapModal.hide()
  }

  // 弹窗关闭后重置表单
  modal.addEventListener('hidden.bs.modal', () => {
    resetBlogForm()
  }, { once: true })
}
</script>