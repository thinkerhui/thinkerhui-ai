<template>
  <div class="home-view">
    <header class="header">
      <Avatar :size="120" :is-online="true">
        <slot name="avatar-icon">🤖</slot>
      </Avatar>
      
      <h1 class="greeting">{{ greeting }}</h1>
      <p class="subtitle">{{ subtitle }}</p>
    </header>

    <main class="content">
      <slot></slot>
    </main>

    <footer class="footer">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import Avatar from '../components/common/Avatar.vue'
import { useThemeStore } from '../stores/theme'

const themeStore = useThemeStore()

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return '早上好！'
  if (hour < 18) return '下午好！'
  return '晚上好！'
})

const subtitle = computed(() => '我是你的 AI 数字伙伴')

onMounted(() => {
  themeStore.initTheme()
})
</script>

<style scoped>
.home-view {
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  padding-bottom: 100px;
}

.header {
  text-align: center;
  padding: 30px 0;
}

.greeting {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.subtitle {
  color: var(--text-muted, #94a3b8);
  font-size: 0.9rem;
}

.content {
  margin-top: 20px;
}

.footer {
  margin-top: 40px;
  text-align: center;
}
</style>
