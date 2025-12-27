<template>
  <footer class="bg-dark text-light py-5 mt-8">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4 mb-md-0">
          <h5 class="mb-3">
            <i class="bi bi-book-half me-2"></i> 我的个人博客
          </h5>
          <p class="text-muted">
            专注于前端技术分享，记录学习历程，分享实战经验。
          </p>
        </div>
        <div class="col-md-4 mb-4 mb-md-0">
          <h5 class="mb-3">联系方式</h5>
          <ul class="list-unstyled">
            <li class="mb-2">
              <i class="bi bi-envelope text-muted me-2"></i>
              <span class="text-muted">admin@boke-demo.com</span>
            </li>
            <li class="mb-2">
              <i class="bi bi-phone text-muted me-2"></i>
              <span class="text-muted">138-0000-0000</span>
            </li>
            <li>
              <i class="bi bi-geo-alt text-muted me-2"></i>
              <span class="text-muted">北京市朝阳区某某大厦</span>
            </li>
          </ul>
        </div>
        <div class="col-md-4">
          <h5 class="mb-3">社交媒体</h5>
          <div class="d-flex gap-3">
            <a href="#!" class="text-light fs-4" style="opacity: 0.8;" hover="opacity: 1;">
              <i class="bi bi-github"></i>
            </a>
            <a href="#!" class="text-light fs-4" style="opacity: 0.8;" hover="opacity: 1;">
              <i class="bi bi-weibo"></i>
            </a>
            <a href="#!" class="text-light fs-4" style="opacity: 0.8;" hover="opacity: 1;">
              <i class="bi bi-wechat"></i>
            </a>
            <a href="#!" class="text-light fs-4" style="opacity: 0.8;" hover="opacity: 1;">
              <i class="bi bi-twitter"></i>
            </a>
          </div>
        </div>
      </div>
      <hr class="my-4 bg-secondary opacity-50">
      <div class="text-center text-muted">
        <p>&copy; {{ new Date().getFullYear() }} 我的个人博客. 保留所有权利.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// 无逻辑，仅展示静态内容
</script>