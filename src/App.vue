<template>
  <HomeView>
    <template #avatar-icon>🧠</template>
    
    <Card variant="gradient">
      <h2>功能模块</h2>
      <p style="color: var(--text-muted, #94a3b8); margin: 10px 0;">
        选择你想要的功能，开始我们的对话
      </p>
    </Card>

    <div class="feature-grid">
      <Card 
        v-for="feature in features" 
        :key="feature.id"
        class="feature-card"
        @click="handleFeatureClick(feature)"
      >
        <span class="feature-icon">{{ feature.icon }}</span>
        <h3>{{ feature.name }}</h3>
        <p>{{ feature.desc }}</p>
      </Card>
    </div>

    <Card class="quick-actions">
      <h3>快捷操作</h3>
      <div class="actions-grid">
        <button 
          v-for="action in quickActions" 
          :key="action.id"
          class="action-btn"
          @click="action.handler"
        >
          {{ action.icon }} {{ action.name }}
        </button>
      </div>
    </Card>

    <template #footer>
      <ThemeSwitcher />
      <p class="version">AI Partner v1.0.0</p>
    </template>
  </HomeView>
</template>

<script setup>
import { ref } from 'vue'
import HomeView from './views/HomeView.vue'
import Card from './components/common/Card.vue'
import ThemeSwitcher from './components/theme/ThemeSwitcher.vue'

const features = ref([
  { id: 'chat', name: '智能对话', desc: '基于 AI 的自然语言对话', icon: '💬' },
  { id: 'theme', name: '主题换色', desc: '个性化界面颜色', icon: '🎨' },
  { id: 'schedule', name: '日程管理', desc: '智能提醒与规划', icon: '📅' },
  { id: 'notes', name: '语音笔记', desc: '语音转文字记录', icon: '🎙️' }
])

const quickActions = ref([
  { id: 'settings', name: '设置', icon: '⚙️', handler: () => console.log('设置') },
  { id: 'help', name: '帮助', icon: '❓', handler: () => console.log('帮助') }
])

function handleFeatureClick(feature) {
  console.log('点击功能:', feature.name)
}
</script>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-top: 20px;
}

.feature-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
}

.feature-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 10px;
}

.feature-card h3 {
  font-size: 1rem;
  margin-bottom: 5px;
}

.feature-card p {
  font-size: 0.8rem;
  color: var(--text-muted, #94a3b8);
}

.quick-actions {
  margin-top: 20px;
}

.quick-actions h3 {
  margin-bottom: 15px;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: rgba(99, 102, 241, 0.2);
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.action-btn:hover {
  background: rgba(99, 102, 241, 0.4);
}

.version {
  margin-top: 30px;
  font-size: 0.8rem;
  color: var(--text-muted, #94a3b8);
}
</style>
