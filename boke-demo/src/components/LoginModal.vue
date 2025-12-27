<template>
  <!-- 登录弹窗 -->
  <div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-sm">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="loginModalLabel">
            <i class="bi bi-person-circle"></i> 登录系统
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label for="username" class="form-label">用户名</label>
              <input 
                type="text" 
                class="form-control" 
                id="username" 
                v-model="loginForm.username"
                :class="{'is-invalid': validateStatus.username}"
                placeholder="请输入用户名（admin）"
              >
              <div class="invalid-feedback" v-if="validateStatus.username">
                用户名不能为空
              </div>
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">密码</label>
              <input 
                type="password" 
                class="form-control" 
                id="password" 
                v-model="loginForm.password"
                :class="{'is-invalid': validateStatus.password}"
                placeholder="请输入密码（123456）"
              >
              <div class="invalid-feedback" v-if="validateStatus.password">
                密码不能为空
              </div>
            </div>
            <button type="submit" class="btn btn-primary w-100">
              <i class="bi bi-box-arrow-in-right"></i> 登录
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { storage } from '@/utils/storage'

// 定义登录表单
const loginForm = reactive({
  username: '',
  password: ''
})

// 验证状态
const validateStatus = reactive({
  username: false,
  password: false
})

// 定义Emit事件
const emit = defineEmits(['loginSuccess', 'showToast'])

// 处理登录逻辑
const handleLogin = () => {
  // 表单验证
  let isValid = true
  validateStatus.username = !loginForm.username.trim()
  validateStatus.password = !loginForm.password.trim()
  if (validateStatus.username || validateStatus.password) {
    isValid = false
  }

  if (!isValid) return

  // 获取用户列表
  const userList = storage.get('userList') || []
  const user = userList.find(
    (u) => u.username === loginForm.username.trim() && u.password === loginForm.password.trim()
  )

  if (user) {
    // 登录成功，保存当前用户状态
    const currentUser = {
      username: user.username,
      nickname: user.nickname
    }
    storage.set('currentUser', currentUser)
    
    // 触发事件
    emit('loginSuccess', currentUser)
    emit('showToast', {
      type: 'success',
      title: '登录成功',
      message: `欢迎回来，${user.nickname}！`
    })

    // 关闭弹窗（使用Bootstrap API）
    const modal = document.getElementById('loginModal')
    const bootstrapModal = window.bootstrap.Modal.getInstance(modal)
    if (bootstrapModal) {
      bootstrapModal.hide()
    }

    // 重置表单
    loginForm.username = ''
    loginForm.password = ''
  } else {
    // 登录失败
    emit('showToast', {
      type: 'error',
      title: '登录失败',
      message: '用户名或密码错误，请重试！'
    })
  }
}
</script>