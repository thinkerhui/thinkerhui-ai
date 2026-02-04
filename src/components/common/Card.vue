<template>
  <div class="card" :class="[variant]">
    <slot></slot>
  </div>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'outlined', 'gradient'].includes(v)
  }
})
</script>

<style scoped>
.card {
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 20px;
}

.card.outlined {
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.card.gradient {
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(30, 41, 59, 0.7));
}
</style>
