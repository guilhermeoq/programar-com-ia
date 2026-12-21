<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useClipboard } from '../composables/useClipboard'

const { toastMessage } = useClipboard()
</script>

<template>
  <Transition name="toast">
    <div v-if="toastMessage" class="toast" role="status" aria-live="polite">
      <span class="toast__icon"><Check :size="14" /></span>
      <span>{{ toastMessage }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 90;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.95rem;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 0.84rem;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
}

.toast__icon {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--status-done-bg);
  color: var(--status-done);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
