import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref('default')
  
  const themes = ref([
    { id: 'default', name: '默认紫', primary: '#6366f1', secondary: '#8b5cf6', accent: '#f59e0b' },
    { id: 'pink', name: '粉嫩', primary: '#ec4899', secondary: '#f472b6', accent: '#fbbf24' },
    { id: 'green', name: '清新绿', primary: '#10b981', secondary: '#34d399', accent: '#fbbf24' },
    { id: 'blue', name: '深海蓝', primary: '#3b82f6', secondary: '#60a5fa', accent: '#fcd34d' },
    { id: 'dark', name: '暗黑', primary: '#1e293b', secondary: '#334155', accent: '#f59e0b' }
  ])

  const activeTheme = computed(() => 
    themes.value.find(t => t.id === currentTheme.value) || themes.value[0]
  )

  function setTheme(themeId) {
    currentTheme.value = themeId
    document.documentElement.setAttribute('data-theme', themeId)
    localStorage.setItem('ai-theme', themeId)
  }

  function initTheme() {
    const saved = localStorage.getItem('ai-theme')
    if (saved) {
      setTheme(saved)
    }
  }

  return { currentTheme, themes, activeTheme, setTheme, initTheme }
})
