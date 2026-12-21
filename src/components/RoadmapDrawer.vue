<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  ExternalLink,
  X
} from 'lucide-vue-next'
import type { FlattenedRoadmapNode } from '../data/roadmap'
import type { NodeStatus } from '../composables/useRoadmapProgress'
import { PROMPT_TEMPLATES, renderPromptText } from '../data/prompts'
import { useClipboard } from '../composables/useClipboard'

const props = defineProps<{
  node: FlattenedRoadmapNode | null
  status: NodeStatus
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'setStatus', id: string, status: NodeStatus): void
  (e: 'openInGuide', sectionId: string): void
}>()

const { copyText } = useClipboard()
const copiedPromptId = ref<string | null>(null)

const relatedPrompts = computed(() => {
  if (!props.node?.promptIds?.length) return []
  return props.node.promptIds
    .map((id) => PROMPT_TEMPLATES.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

async function handleCopyPrompt(id: string) {
  const prompt = PROMPT_TEMPLATES.find((p) => p.id === id)
  if (!prompt) return
  const text = renderPromptText(prompt, { idea: '', stack: '', projectDir: '' })
  const ok = await copyText(text, `Prompt "${prompt.stepBadge}" copiado`)
  if (ok) {
    copiedPromptId.value = id
    window.setTimeout(() => {
      if (copiedPromptId.value === id) copiedPromptId.value = null
    }, 1800)
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="node" class="drawer-backdrop" @click="emit('close')"></div>
    </Transition>

    <Transition name="slide">
      <aside
        v-if="node"
        class="drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="node.title"
      >
        <div class="drawer__header">
          <div class="drawer__eyebrow">
            <span class="stage-pill">Etapa {{ node.stageNumber }}</span>
            <span v-if="!node.isStage" class="kind-pill" :class="`kind-pill--${node.kind}`">
              {{ node.kind === 'essential' ? 'Essencial' : 'Recomendado' }}
            </span>
          </div>
          <button type="button" class="close-btn" @click="emit('close')" aria-label="Fechar painel">
            <X :size="18" />
          </button>
        </div>

        <div class="drawer__body">
          <h2 class="drawer__title">{{ node.title }}</h2>
          <p class="drawer__summary">{{ node.summary }}</p>

          <div class="status-bar" role="group" aria-label="Status do tópico">
            <button
              type="button"
              class="status-btn"
              :class="{ 'is-active is-pending': status === 'pending' }"
              @click="emit('setStatus', node.id, 'pending')"
            >
              <Circle :size="14" />
              <span>Pendente</span>
            </button>
            <button
              type="button"
              class="status-btn"
              :class="{ 'is-active is-progress': status === 'in_progress' }"
              @click="emit('setStatus', node.id, 'in_progress')"
            >
              <Clock :size="14" />
              <span>Em andamento</span>
            </button>
            <button
              type="button"
              class="status-btn"
              :class="{ 'is-active is-done': status === 'done' }"
              @click="emit('setStatus', node.id, 'done')"
            >
              <CheckCircle2 :size="14" />
              <span>Concluído</span>
            </button>
          </div>

          <section class="drawer__section">
            <h3 class="section-label">Pontos-chave</h3>
            <ul class="key-points">
              <li v-for="(point, idx) in node.keyPoints" :key="idx">
                {{ point }}
              </li>
            </ul>
          </section>

          <section v-if="relatedPrompts.length" class="drawer__section">
            <h3 class="section-label">Instruções prontas para copiar</h3>
            <div class="prompt-list">
              <div v-for="prompt in relatedPrompts" :key="prompt.id" class="mini-prompt">
                <div class="mini-prompt__top">
                  <div>
                    <span class="mini-prompt__badge">{{ prompt.stepBadge }}</span>
                    <p class="mini-prompt__title">{{ prompt.title }}</p>
                  </div>
                  <button
                    type="button"
                    class="mini-prompt__copy"
                    :class="{ 'is-copied': copiedPromptId === prompt.id }"
                    @click="handleCopyPrompt(prompt.id)"
                  >
                    <Check v-if="copiedPromptId === prompt.id" :size="14" />
                    <Copy v-else :size="14" />
                    <span>{{ copiedPromptId === prompt.id ? 'Copiado' : 'Copiar' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section v-if="node.resources?.length" class="drawer__section">
            <h3 class="section-label">Referências recomendadas</h3>
            <ul class="resource-list">
              <li v-for="res in node.resources" :key="res.url">
                <a :href="res.url" target="_blank" rel="noopener noreferrer">
                  <span>{{ res.label }}</span>
                  <ExternalLink :size="13" />
                </a>
              </li>
            </ul>
          </section>
        </div>

        <div class="drawer__footer">
          <button
            type="button"
            class="primary-cta"
            @click="emit('openInGuide', node.sectionId)"
          >
            <span>Ler seção completa no Guia</span>
            <ArrowRight :size="16" />
          </button>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: var(--backdrop);
  backdrop-filter: blur(2px);
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 70;
  width: min(460px, 100vw);
  background: var(--bg-surface);
  border-left: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
}

.drawer__header {
  padding: 1.1rem 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.stage-pill {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

.kind-pill {
  font-size: 0.72rem;
  font-weight: 500;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
}

.kind-pill--essential {
  background: var(--accent-soft);
  color: var(--accent);
}

.kind-pill--recommended {
  background: var(--bg-subtle);
  color: var(--text-muted);
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 1.4rem 1.35rem;
}

.drawer__title {
  margin: 0 0 0.6rem;
  font-size: 1.28rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.drawer__summary {
  margin: 0 0 1.25rem;
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.status-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.45rem;
  margin-bottom: 1.6rem;
}

.status-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.48rem 0.4rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-canvas);
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 500;
  transition: all 0.15s ease;
}

.status-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.status-btn.is-active.is-pending {
  border-color: var(--text-primary);
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.status-btn.is-active.is-progress {
  border-color: var(--status-progress-border);
  background: var(--status-progress-bg);
  color: var(--status-progress);
}

.status-btn.is-active.is-done {
  border-color: var(--status-done-border);
  background: var(--status-done-bg);
  color: var(--status-done);
}

.drawer__section {
  margin-bottom: 1.5rem;
}

.section-label {
  margin: 0 0 0.65rem;
  font-size: 0.74rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.key-points {
  margin: 0;
  padding-left: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.89rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.prompt-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.mini-prompt {
  padding: 0.72rem 0.85rem;
  border-radius: 9px;
  border: 1px solid var(--border-prompt);
  background: var(--bg-prompt);
}

.mini-prompt__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.mini-prompt__badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 0.15rem;
}

.mini-prompt__title {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.35;
}

.mini-prompt__copy {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.35rem 0.68rem;
  border-radius: 7px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 0.78rem;
  font-weight: 500;
}

.mini-prompt__copy:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.mini-prompt__copy.is-copied {
  border-color: var(--status-done-border);
  background: var(--status-done-bg);
  color: var(--status-done);
}

.resource-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.resource-list a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-canvas);
  font-size: 0.84rem;
  color: var(--text-primary);
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.resource-list a:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.drawer__footer {
  padding: 1rem 1.35rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.primary-cta {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.72rem 1rem;
  border-radius: 9px;
  border: 0;
  background: var(--roadmap-node-core-bg);
  color: var(--roadmap-node-core-text);
  font-size: 0.88rem;
  font-weight: 600;
  transition: opacity 0.15s ease;
}

.primary-cta:hover {
  opacity: 0.9;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
