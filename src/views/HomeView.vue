<template>
  <div class="home-view">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <el-avatar :size="80" class="avatar">
            <el-icon :size="50"><Monitor /></el-icon>
          </el-avatar>
          <h1 class="greeting">{{ greeting }}</h1>
          <p class="subtitle">{{ subtitle }}</p>
        </div>
      </el-header>

      <el-main class="content">
        <!-- 功能模块 -->
        <el-card class="feature-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <el-icon><Grid /></el-icon>
              <span>功能模块</span>
            </div>
          </template>
          <p class="description">选择你想要的功能，开始我们的对话</p>
          
          <el-row :gutter="15" class="feature-grid">
            <el-col :span="12" v-for="feature in features" :key="feature.id">
              <div class="feature-item" @click="handleFeatureClick(feature)">
                <el-icon :size="32" class="feature-icon"><component :is="feature.icon" /></el-icon>
                <h4>{{ feature.name }}</h4>
                <p>{{ feature.desc }}</p>
              </div>
            </el-col>
          </el-row>
        </el-card>

        <!-- 快捷操作 -->
        <el-card class="quick-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <el-icon><Operation /></el-icon>
              <span>快捷操作</span>
            </div>
          </template>
          
          <div class="actions-row">
            <el-button 
              v-for="action in quickActions" 
              :key="action.id"
              :type="action.type" 
              round
              @click="action.handler"
            >
              <el-icon><component :is="action.icon" /></el-icon>
              {{ action.name }}
            </el-button>
          </div>
        </el-card>
      </el-main>

      <el-footer class="footer">
        <ThemeSwitcher />
        <p class="version">AI Partner v2.0.0</p>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { 
  ChatDotRound, 
  Brush, 
  Calendar, 
  Microphone,
  Setting,
  QuestionFilled,
  Monitor,
  Grid,
  Operation
} from '@element-plus/icons-vue'
import Avatar from '../components/common/Avatar.vue'
import Card from '../components/common/Card.vue'
import ThemeSwitcher from '../components/theme/ThemeSwitcher.vue'

const themeStore = useThemeStore()

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return '早上好！'
  if (hour < 18) return '下午好！'
  return '晚上好！'
})

const subtitle = computed(() => '我是你的 AI 数字伙伴')

const features = computed(() => [
  { id: 'chat', name: '智能对话', desc: '基于 AI 的自然语言对话', icon: ChatDotRound },
  { id: 'theme', name: '主题换色', desc: '个性化界面颜色', icon: Brush },
  { id: 'schedule', name: '日程管理', desc: '智能提醒与规划', icon: Calendar },
  { id: 'notes', name: '语音笔记', desc: '语音转文字记录', icon: Microphone }
])

const quickActions = computed(() => [
  { id: 'settings', name: '设置', icon: Setting, type: 'primary', handler: () => console.log('设置') },
  { id: 'help', name: '帮助', icon: QuestionFilled, handler: () => console.log('帮助') }
])

function handleFeatureClick(feature) {
  console.log('点击功能:', feature.name)
}

onMounted(() => {
  themeStore.initTheme()
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  background: var(--bg-primary, #0f172a);
}

.header {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, var(--primary-color, #6366f1) 0%, var(--secondary-color, #8b5cf6) 100%);
}

.header-content {
  max-width: 480px;
  margin: 0 auto;
}

.avatar {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  margin-bottom: 15px;
}

.greeting {
  font-size: 1.8rem;
  font-weight: 600;
  color: white;
  margin-bottom: 8px;
}

.subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
}

.content {
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
}

.feature-card,
.quick-card {
  margin-bottom: 20px;
  border-radius: 16px;
  background: var(--bg-card, #1e293b);
  border: 1px solid var(--border-color, #334155);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-primary, #f1f5f9);
}

.description {
  color: var(--text-muted, #94a3b8);
  font-size: 0.9rem;
  margin-bottom: 20px;
}

.feature-grid {
  margin-top: 10px;
}

.feature-item {
  text-align: center;
  padding: 20px 15px;
  border-radius: 12px;
  background: var(--bg-secondary, #334155);
  cursor: pointer;
  transition: all 0.3s ease;
}

.feature-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  background: var(--primary-color, #6366f1);
}

.feature-icon {
  color: var(--primary-color, #6366f1);
  margin-bottom: 10px;
}

.feature-item:hover .feature-icon {
  color: white;
}

.feature-item h4 {
  color: var(--text-primary, #f1f5f9);
  font-size: 0.95rem;
  margin-bottom: 5px;
}

.feature-item p {
  color: var(--text-muted, #94a3b8);
  font-size: 0.8rem;
}

.feature-item:hover p {
  color: rgba(255, 255, 255, 0.8);
}

.actions-row {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.footer {
  text-align: center;
  padding: 30px 20px;
}

.version {
  margin-top: 20px;
  font-size: 0.85rem;
  color: var(--text-muted, #94a3b8);
}

:deep(.el-card__header) {
  border-bottom: 1px solid var(--border-color, #334155);
  background: var(--bg-secondary, #334155);
}

:deep(.el-button--primary) {
  --el-button-bg-color: var(--primary-color, #6366f1);
  --el-button-border-color: var(--primary-color, #6366f1);
}
</style>
