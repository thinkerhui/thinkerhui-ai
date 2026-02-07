<template>
  <HomeView>
    <template #avatar-icon>
      <el-icon :size="60"><Monitor /></el-icon>
    </template>

    <el-config-provider :locale="locale">
      <!-- HomeView 内容由 HomeView.vue 自行处理 -->
    </el-config-provider>
  </HomeView>
</template>

<script setup>
import { ref } from 'vue'
import HomeView from './views/HomeView.vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const locale = ref(zhCn)
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: var(--bg-primary, #0f172a);
  color: var(--text-primary, #f1f5f9);
}

/* Element Plus 深色主题适配 */
.el-card {
  --el-card-bg-color: #1e293b;
  --el-card-border-color: #334155;
}

.el-button--primary {
  --el-button-bg-color: #6366f1;
  --el-button-border-color: #6366f1;
}

.el-avatar {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
}

/* 平滑过渡 */
* {
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
</style>
