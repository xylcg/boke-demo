import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import BlogDetail from './views/BlogDetail.vue'

// 引入Bootstrap核心样式和JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// 配置路由
const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/blog/:id', name: 'BlogDetail', component: BlogDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 创建Vue应用并挂载
const app = createApp(App)
app.use(router)
app.mount('#app')