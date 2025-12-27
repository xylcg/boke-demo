/**
 * localStorage封装工具类，实现数据持久化
 */
export const storage = {
  // 存储数据
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
  },

  // 获取数据
  get(key) {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  },

  // 删除数据
  remove(key) {
    localStorage.removeItem(key)
  },

  // 清空所有数据
  clear() {
    localStorage.clear()
  }
}

/**
 * 初始化博客数据（如果本地无数据则添加初始数据）
 */
export const initBlogData = () => {
  const blogs = storage.get('blogList')
  if (!blogs) {
    const initialBlogs = [
      {
        id: 1,
        title: 'Vue 3 Composition API 完全指南',
        content: 'Vue 3 的 Composition API 是对 Vue 2 选项式 API 的补充和增强，它提供了更灵活的代码组织方式，尤其适合复杂组件的开发。本文将详细讲解 ref、reactive、computed、watch 等核心 API 的使用场景和最佳实践，帮助你快速上手 Vue 3 现代化开发。',
        summary: 'Vue 3 Composition API 核心知识点详解，包含 ref、reactive 等 API 的实战用法。',
        category: '前端',
        author: '管理员',
        publishDate: '2025-01-15',
        views: 1258
      },
      {
        id: 2,
        title: 'Bootstrap 5 响应式布局实战',
        content: 'Bootstrap 5 作为目前最流行的前端 UI 框架之一，移除了对 jQuery 的依赖，提供了更轻量、更强大的组件。本文将通过实战案例，讲解栅格系统、响应式工具类、常用组件的使用，帮助你快速搭建美观且适配多设备的网页界面。',
        summary: 'Bootstrap 5 栅格系统与常用组件实战，快速实现响应式网页开发。',
        category: '前端',
        author: '管理员',
        publishDate: '2025-02-20',
        views: 987
      },
      {
        id: 3,
        title: 'localStorage 数据持久化最佳实践',
        content: '在前端开发中，localStorage 是实现数据持久化的重要方案，它可以将数据存储在用户浏览器中，即使刷新页面也不会丢失。本文将讲解 localStorage 的使用限制、数据格式处理、封装工具类以及常见问题解决方案，帮助你更安全、高效地使用 localStorage。',
        summary: 'localStorage 封装与实战，解决前端数据持久化的常见问题。',
        category: '前端',
        author: '管理员',
        publishDate: '2025-03-10',
        views: 765
      },
      {
        id: 4,
        title: 'Node.js 入门：搭建第一个后端服务',
        content: 'Node.js 让 JavaScript 能够运行在服务器端，彻底改变了前端开发者的技术边界。本文将从环境搭建、基础语法、HTTP 模块入手，一步步教你搭建一个简单的后端服务，实现接口请求、数据返回等基础功能，为后续全栈开发打下基础。',
        summary: 'Node.js 基础入门，快速搭建第一个 HTTP 服务并实现接口功能。',
        category: '后端',
        author: '管理员',
        publishDate: '2025-01-28',
        views: 1098
      },
      {
        id: 5,
        title: 'Git 常用命令与版本控制流程',
        content: 'Git 是目前最流行的分布式版本控制系统，它可以帮助开发者高效管理代码版本，协同开发。本文将详细讲解 Git 的初始化、提交、分支、合并、远程仓库同步等常用命令，以及团队开发中的版本控制流程，帮助你摆脱 Git 操作困扰。',
        summary: 'Git 核心命令与团队协作流程，轻松掌握版本控制技巧。',
        category: '工具',
        author: '管理员',
        publishDate: '2025-02-12',
        views: 876
      },
      {
        id: 6,
        title: '前端性能优化：从入门到进阶',
        content: '随着网页功能的日益复杂，前端性能优化变得越来越重要。本文将从资源加载、渲染优化、代码优化三个维度，讲解图片压缩、懒加载、代码分割、缓存策略等实用优化技巧，帮助你打造更快、更流畅的网页体验。',
        summary: '前端性能优化全攻略，涵盖资源、渲染、代码三大核心优化方向。',
        category: '前端',
        author: '管理员',
        publishDate: '2025-03-25',
        views: 1123
      }
    ]
    storage.set('blogList', initialBlogs)
  }

  // 初始化用户信息（预设测试账号）
  const user = storage.get('currentUser')
  if (!user) {
    storage.set('userList', [{ username: 'admin', password: '123456', nickname: '管理员' }])
  }
}