<template>
  <div class="theme-switcher">
    <h3>🎨 选择主题</h3>
    <div class="theme-grid">
      <button 
        v-for="theme in themes" 
        :key="theme.id"
        :class="{ active: currentTheme === theme.id }"
        :style="{ '--theme-primary': theme.primary }"
        @click="setTheme(theme.id)"
      >
        <span class="color-dot" :style="{ background: theme.primary }"></span>
        {{ theme.name }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '../../stores/theme'
import { storeToRefs } from 'pinia'

const store = useThemeStore()
const { themes, currentTheme } = storeToRefs(store)
const { setTheme } = store
</script>

<style scoped>
.theme-switcher {
  padding: 20px;
}

.theme-switcher h3 {
  margin-bottom: 15px;
  font-size: 1.1rem;
}

.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 10px;
}

button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 2px solid transparent;
  border-radius: 12px;
  background: rgba(30, 41, 59, 0.8);
  color: white;
  cursor: pointer;
  transition: all 0.3s;
}

button:hover {
  border-color: var(--theme-primary);
}

button.active {
  border-color: var(--theme-primary);
  background: rgba(99, 102, 241, 0.2);
}

.color-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
}
</style>
