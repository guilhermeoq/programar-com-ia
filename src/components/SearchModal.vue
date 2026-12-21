<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { BookOpen, Copy, Map, Search, Sparkles, X } from 'lucide-vue-next'
import type { TocItem } from '../utils/markdown'
import { getAllRoadmapNodes } from '../data/roadmap'
import { PROMPT_TEMPLATES, renderPromptText } from '../data/prompts'
import { useClipboard } from '../composables/useClipboard'

interface SearchResult {
  id: string
  kind: 'guide' | 'roadmap' | 'prompt'
  title: string
  subtitle: string
  sectionId: string
  promptId?: string
}

const props = defineProps<{
  open: boolean
  toc: TocItem[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'selectGuideSection', sectionId: string): void
  (e: 'selectRoadmap'): void
  (e: 'selectPrompts'): void
}>()

const { copyText } = useClipboard()
const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const activeIndex = ref(0)

const roadmapNodes = getAllRoadmapNodes()

const allItems = computed<SearchResult[]>(() => {
  const results: SearchResult[] = []

  for (const p of PROMPT_TEMPLATES) {
    results.push({
      id: `prompt-${p.id}`,
      kind: 'prompt',
      title: p.title,
      subtitle: p.stepBadge,
      sectionId: p.sectionId,
      promptId: p.id
    })
  }

  for (const item of props.toc) {
    results.push({
      id: `guide-${item.id}`,
      kind: 'guide',
      title: item.text,
      subtitle: item.level === 2 ? 'Capítulo do Guia' : 'Seção do Guia',
      sectionId: item.id
    })
  }

  for (const node of roadmapNodes) {
    results.push({
      id: `roadmap-${node.id}`,
      kind: 'roadmap',
      title: node.title,
      subtitle: `Roadmap · Etapa ${node.stageNumber}`,
      sectionId: node.sectionId
    })
  }

  return results
})

function normalize(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

const filtered = computed(() => {
  const q = normalize(query.value.trim())
  if (!q) {
    return allItems.value.slice(0, 10)
  }
  return allItems.value
    .filter(
      (item) => normalize(item.title).includes(q) || normalize(item.subtitle).includes(q)
    )
    .slice(0, 14)
})

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  }
)

watch(filtered, () => {
  activeIndex.value = 0
})

function handleSelect(item: SearchResult) {
  emit('close')
  if (item.kind === 'prompt') {
    emit('selectPrompts')
  } else if (item.kind === 'roadmap') {
    emit('selectRoadmap')
  } else {
    emit('selectGuideSection', item.sectionId)
  }
}

async function handleQuickCopy(item: SearchResult) {
  if (!item.promptId) return
  const prompt = PROMPT_TEMPLATES.find((p) => p.id === item.promptId)
  if (!prompt) return
  const text = renderPromptText(prompt, { idea: '', stack: '', projectDir: '' })
  await copyText(text, `"${prompt.stepBadge}" copiado`)
  emit('close')
}

function handleKeydown(event: KeyboardEvent) {
  if (!filtered.value.length) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % filtered.value.length
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + filtered.value.length) % filtered.value.length
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const current = filtered.value[activeIndex.value]
    if (current) handleSelect(current)
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="search-backdrop" @click="emit('close')">
        <div
          class="search-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Buscar no guia"
          @click.stop
          @keydown="handleKeydown"
        >
          <div class="search-input-row">
            <Search :size="17" class="search-icon" />
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="search-input"
              placeholder="Buscar seções, prompts, Kimi, MCP, SQLite, AGENTS.md..."
            />
            <button type="button" class="close-btn" @click="emit('close')" aria-label="Fechar busca">
              <X :size="16" />
            </button>
          </div>

          <div class="search-results">
            <p v-if="!filtered.length" class="empty-msg">
              Nenhum resultado para "{{ query }}".
            </p>

            <div
              v-for="(item, idx) in filtered"
              :key="item.id"
              class="result-row"
              :class="{ 'is-active': idx === activeIndex }"
              @mouseenter="activeIndex = idx"
              @click="handleSelect(item)"
            >
              <span class="result-icon">
                <Sparkles v-if="item.kind === 'prompt'" :size="15" />
                <Map v-else-if="item.kind === 'roadmap'" :size="15" />
                <BookOpen v-else :size="15" />
              </span>
              <div class="result-text">
                <span class="result-title">{{ item.title }}</span>
                <span class="result-sub">{{ item.subtitle }}</span>
              </div>
              <button
                v-if="item.kind === 'prompt'"
                type="button"
                class="result-copy"
                @click.stop="handleQuickCopy(item)"
                title="Copiar prompt direto"
              >
                <Copy :size="13" />
                <span>Copiar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: var(--backdrop);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: min(14vh, 110px) 1rem 1rem;
}

.search-dialog {
  width: min(580px, 100%);
  border-radius: 14px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.search-input-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.search-icon {
  color: var(--text-muted);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: 0;
  background: transparent;
  font-size: 0.94rem;
  color: var(--text-primary);
  outline: none;
}

.search-input::placeholder {
  color: var(--text-muted);
}

.close-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.search-results {
  max-height: 390px;
  overflow-y: auto;
  padding: 0.45rem;
}

.empty-msg {
  margin: 0;
  padding: 1.5rem 1rem;
  text-align: center;
  font-size: 0.86rem;
  color: var(--text-muted);
}

.result-row {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 0.72rem;
  border-radius: 9px;
  cursor: pointer;
  transition: background-color 0.12s ease;
}

.result-row.is-active {
  background: var(--bg-subtle);
}

.result-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.result-row.is-active .result-icon {
  color: var(--accent);
  border-color: var(--border-prompt);
}

.result-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.result-title {
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-sub {
  font-size: 0.74rem;
  color: var(--text-muted);
}

.result-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem 0.55rem;
  border-radius: 6px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 0.74rem;
  font-weight: 500;
}

.result-copy:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.16s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
