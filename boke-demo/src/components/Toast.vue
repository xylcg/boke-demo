<template>
  <div 
    class="toast position-fixed" 
    :class="{
      'text-bg-success': type === 'success',
      'text-bg-danger': type === 'error',
      'text-bg-info': type === 'info'
    }"
    role="alert"
    aria-live="assertive"
    aria-atomic="true"
    :style="{ top: '20px', right: '20px', zIndex: 9999 }"
    ref="toastRef"
  >
    <div class="toast-header">
      <i class="bi" :class="iconClass"></i>
      <strong class="me-auto ms-2">{{ title }}</strong>
      <button 
        type="button" 
        class="btn-close" 
        data-bs-dismiss="toast" 
        aria-label="Close"
        @click="handleClose"
      ></button>
    </div>
    <div class="toast-body">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

// 定义Props
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'info', // success/error/info
    validator: (val) => ['success', 'error', 'info'].includes(val) // 增加类型校验
  },
  title: {
    type: String,
    default: '提示'
  }
})

// 定义响应式引用
const toastRef = ref(null)
let toastInstance = null // 无需ref，普通变量即可

// 计算图标类
const iconClass = ref('bi-info-circle')
watch(() => props.type, (newType) => {
  switch (newType) {
    case 'success':
      iconClass.value = 'bi-check-circle'
      break
    case 'error':
      iconClass.value = 'bi-exclamation-circle'
      break
    case 'info':
      iconClass.value = 'bi-info-circle'
      break
    default:
      iconClass.value = 'bi-info-circle'
  }
}, { immediate: true })

// 初始化Toast实例（适配Bootstrap 5原生API）
onMounted(() => {
  if (toastRef.value && window.bootstrap) {
    // Bootstrap 5 通过 window.bootstrap.Toast 实例化
    toastInstance = new window.bootstrap.Toast(toastRef.value, {
      autohide: true,
      delay: 3000
    })
  }
})

// 监听显示状态
watch(() => props.show, (newShow) => {
  if (toastInstance) {
    if (newShow) {
      toastInstance.show()
    } else {
      toastInstance.hide()
    }
  }
}, { immediate: true })

// 手动关闭Toast（适配Bootstrap关闭逻辑）
const handleClose = () => {
  if (toastInstance) {
    toastInstance.hide()
    // 通知父组件更新show状态（避免状态不一致）
    emit('update:show', false)
  }
}

// 组件卸载时销毁Toast实例（防止内存泄漏）
onUnmounted(() => {
  if (toastInstance) {
    toastInstance.dispose()
    toastInstance = null
  }
})

// 定义emit（用于双向绑定show状态）
const emit = defineEmits(['update:show'])
</script>

<style scoped>
/* 可选：补充Toast样式优化，避免默认样式问题 */
.toast {
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
  border: none;
}
.toast-header .btn-close {
  padding: 0.5rem 0.5rem;
}
</style>