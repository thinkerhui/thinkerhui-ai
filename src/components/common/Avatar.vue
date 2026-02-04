<template>
  <div class="avatar-container" :style="{ width: size + 'px', height: size + 'px' }">
    <div 
      class="avatar" 
      :style="{ 
        width: size + 'px', 
        height: size + 'px',
        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`
      }"
    >
      <slot>🤖</slot>
    </div>
    <div v-if="showStatus" class="status-dot" :class="{ online: isOnline }"></div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import { computed } from 'vue'

const props = defineProps({
  size: { type: Number, default: 120 },
  showStatus: { type: Boolean, default: true },
  isOnline: { type: Boolean, default: true }
})

const themeStore = useThemeStore()
const theme = computed(() => themeStore.activeTheme)
</script>

<style scoped>
.avatar-container {
  position: relative;
  margin: 0 auto;
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 50px;
  border-radius: 50%;
  box-shadow: 0 10px 40px rgba(99, 102, 241, 0.4);
  animation: pulse 2s infinite;
}

.status-dot {
  position: absolute;
  bottom: 5px;
  right: 5px;
  width: 20px;
  height: 20px;
  background: #22c55e;
  border: 3px solid var(--bg-dark, #0f172a);
  border-radius: 50%;
  animation: blink 2s infinite;
}

.status-dot.offline {
  background: #ef4444;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 10px 40px rgba(99, 102, 241, 0.4); }
  50% { box-shadow: 0 10px 60px rgba(99, 102, 241, 0.6); }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
