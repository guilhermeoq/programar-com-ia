<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowUp, List, Map, Sparkles, X } from 'lucide-vue-next'
import type { ParsedGuide } from '../utils/markdown'
import { useClipboard } from '../composables/useClipboard'

const props = defineProps<{
  guide: ParsedGuide
  targetSectionId: string | null
}>()

const emit = defineEmits<{
  (e: 'sectionHandled'): void
  (e: 'openRoadmap'): void
  (e: 'openPrompts'): void
}>()

const { copyText } = useClipboard()
const articleRef = ref<HTMLElement | null>(null)
const activeHeadingId = ref<string>(props.guide.toc[0]?.id ?? '')
const readingProgress = ref(0)
const mobileTocOpen = ref(false)
const showBackToTop = ref(false)

const CHECKLIST_STORAGE_KEY = 'ai-guide-checklist-v1'
let observer: IntersectionObserver | null = null

function loadChecklistState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

function saveChecklistState(state: Record<string, boolean>) {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

function hydrateCheckboxes() {
  const root = articleRef.value
  if (!root) return
  const saved = loadChecklistState()
  const boxes = root.querySelectorAll<HTMLInputElement>('.task-checkbox')
  boxes.forEach((box) => {
    const idx = box.dataset.taskIndex
    if (!idx) return
    const checked = Boolean(saved[idx])
    box.checked = checked
    box.closest('.task-item')?.classList.toggle('is-checked', checked)
  })
}

async function handleArticleClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return

  // Copy button inside code/prompt card
  const copyBtn = target.closest<HTMLButtonElement>('.code-card__copy')
  if (copyBtn) {
    const blockId = copyBtn.dataset.copyId
    if (!blockId) return
    const content = props.guide.codeBlocks[blockId]
    if (!content) return
    const ok = await copyText(content, 'Instrução copiada para a área de transferência')
    if (ok) {
      copyBtn.setAttribute('data-copied', 'true')
      const span = copyBtn.querySelector('span')
      if (span) span.textContent = 'Copiado!'
      window.setTimeout(() => {
        copyBtn.removeAttribute('data-copied')
        if (span) span.textContent = 'Copiar'
      }, 1800)
    }
    return
  }

  // Heading anchor copy
  const anchor = target.closest<HTMLAnchorElement>('.heading-anchor')
  if (anchor) {
    event.preventDefault()
    const id = anchor.dataset.anchorId
    if (id) {
      scrollToSection(id, false)
      const url = `${window.location.origin}${window.location.pathname}#${id}`
      await copyText(url, 'Link da seção copiado')
    }
    return
  }

  // Internal hash link inside markdown prose
  const link = target.closest<HTMLAnchorElement>('a[href^="#"]')
  if (link) {
    event.preventDefault()
    const id = decodeURIComponent(link.getAttribute('href')?.slice(1) ?? '')
    if (id) scrollToSection(id, true)
  }
}

function handleArticleChange(event: Event) {
  const target = event.target as HTMLInputElement | null
  if (!target || !target.classList.contains('task-checkbox')) return
  const idx = target.dataset.taskIndex
  if (!idx) return
  const saved = loadChecklistState()
  saved[idx] = target.checked
  saveChecklistState(saved)
  target.closest('.task-item')?.classList.toggle('is-checked', target.checked)
}

function scrollToSection(id: string, highlight = true) {
  mobileTocOpen.value = false
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  activeHeadingId.value = id
  if (highlight) {
    el.classList.remove('section-flash')
    void el.offsetWidth
    el.classList.add('section-flash')
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function updateScrollProgress() {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0
  showBackToTop.value = scrollTop > 420
}

function setupScrollSpy() {
  observer?.disconnect()
  const root = articleRef.value
  if (!root) return

  const headings = Array.from(root.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
  if (!headings.length) return

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeHeadingId.value = entry.target.id
        }
      }
    },
    {
      rootMargin: '-84px 0px -72% 0px',
      threshold: 0
    }
  )

  headings.forEach((h) => observer?.observe(h))
}

watch(
  () => props.targetSectionId,
  async (id) => {
    if (!id) return
    await nextTick()
    requestAnimationFrame(() => {
      scrollToSection(id, true)
      emit('sectionHandled')
    })
  }
)

onMounted(async () => {
  await nextTick()
  hydrateCheckboxes()
  setupScrollSpy()
  updateScrollProgress()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })

  if (props.targetSectionId) {
    const id = props.targetSectionId
    requestAnimationFrame(() => {
      scrollToSection(id, true)
      emit('sectionHandled')
    })
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', updateScrollProgress)
})
</script>

<template>
  <div class="reader-shell">
    <div class="reading-bar" aria-hidden="true">
      <div class="reading-bar__fill" :style="{ width: `${readingProgress}%` }"></div>
    </div>

    <div class="reader-layout">
      <!-- Sticky Desktop Sidebar TOC -->
      <aside class="toc-sidebar" aria-label="Sumário do guia">
        <div class="toc-sticky">
          <div class="toc-header">
            <span class="toc-title">Neste guia</span>
            <span class="toc-progress">{{ readingProgress }}%</span>
          </div>

          <nav class="toc-nav">
            <a
              v-for="item in guide.toc"
              :key="item.id"
              :href="`#${item.id}`"
              class="toc-link"
              :class="{
                'toc-link--sub': item.level === 3,
                'is-active': activeHeadingId === item.id
              }"
              @click.prevent="scrollToSection(item.id, false)"
            >
              {{ item.text }}
            </a>
          </nav>

          <div class="toc-shortcuts">
            <button type="button" class="toc-shortcut-btn" @click="emit('openRoadmap')">
              <Map :size="14" />
              <span>Ver Roadmap visual</span>
            </button>
            <button type="button" class="toc-shortcut-btn" @click="emit('openPrompts')">
              <Sparkles :size="14" />
              <span>Central de Prompts</span>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Markdown Content -->
      <main class="reader-main">
        <div class="reader-banner">
          <span class="reader-banner__hint">
            Todos os blocos de prompt e terminal abaixo possuem botão de cópia rápida.
          </span>
          <button type="button" class="reader-banner__btn" @click="emit('openPrompts')">
            <Sparkles :size="14" />
            <span>Personalizar prompts</span>
          </button>
        </div>

        <article
          ref="articleRef"
          class="prose"
          v-html="guide.html"
          @click="handleArticleClick"
          @change="handleArticleChange"
        ></article>
      </main>
    </div>

    <!-- Mobile TOC Toggle + Drawer -->
    <button
      type="button"
      class="mobile-toc-fab"
      @click="mobileTocOpen = true"
      aria-label="Abrir sumário"
    >
      <List :size="17" />
      <span>Sumário</span>
    </button>

    <button
      v-if="showBackToTop"
      type="button"
      class="back-top-btn"
      @click="scrollToTop"
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
    >
      <ArrowUp :size="16" />
    </button>

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="mobileTocOpen"
          class="mobile-toc-backdrop"
          @click="mobileTocOpen = false"
        ></div>
      </Transition>
      <Transition name="slide-left">
        <aside v-if="mobileTocOpen" class="mobile-toc-drawer" aria-label="Sumário móvel">
          <div class="mobile-toc-drawer__head">
            <span>Sumário</span>
            <button
              type="button"
              class="mobile-toc-close"
              @click="mobileTocOpen = false"
              aria-label="Fechar sumário"
            >
              <X :size="17" />
            </button>
          </div>
          <nav class="mobile-toc-drawer__list">
            <a
              v-for="item in guide.toc"
              :key="item.id"
              :href="`#${item.id}`"
              class="toc-link"
              :class="{
                'toc-link--sub': item.level === 3,
                'is-active': activeHeadingId === item.id
              }"
              @click.prevent="scrollToSection(item.id, false)"
            >
              {{ item.text }}
            </a>
          </nav>
        </aside>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.reader-shell {
  position: relative;
}

.reading-bar {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  height: 2px;
  z-index: 35;
  background: transparent;
  pointer-events: none;
}

.reading-bar__fill {
  height: 100%;
  background: var(--accent);
  transition: width 0.1s linear;
}

.reader-layout {
  max-width: 1180px;
  margin: 0 auto;
  padding: 2.25rem 1.25rem 5rem;
  display: grid;
  grid-template-columns: 265px minmax(0, 760px);
  gap: 3.25rem;
  align-items: start;
  justify-content: center;
}

.toc-sidebar {
  position: relative;
}

.toc-sticky {
  position: sticky;
  top: 84px;
  max-height: calc(100vh - 108px);
  display: flex;
  flex-direction: column;
}

.toc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.7rem;
  padding: 0 0.5rem;
}

.toc-title {
  font-size: 0.74rem;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.toc-progress {
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
}

.toc-nav {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-right: 0.35rem;
  border-left: 1px solid var(--border-subtle);
}

.toc-link {
  display: block;
  padding: 0.3rem 0.65rem;
  margin-left: -1px;
  border-left: 2px solid transparent;
  font-size: 0.81rem;
  line-height: 1.4;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.14s ease, border-color 0.14s ease, background-color 0.14s ease;
}

.toc-link--sub {
  padding-left: 1.2rem;
  font-size: 0.77rem;
  color: var(--text-muted);
}

.toc-link:hover {
  color: var(--text-primary);
  text-decoration: none;
}

.toc-link.is-active {
  color: var(--accent);
  border-left-color: var(--accent);
  font-weight: 500;
}

.toc-shortcuts {
  margin-top: 1.1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.toc-shortcut-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.toc-shortcut-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.reader-main {
  min-width: 0;
}

.reader-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
  padding: 0.72rem 1rem;
  margin-bottom: 1.75rem;
  border-radius: 10px;
  border: 1px solid var(--border-prompt);
  background: var(--bg-prompt);
}

.reader-banner__hint {
  font-size: 0.83rem;
  color: var(--text-secondary);
}

.reader-banner__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.36rem 0.72rem;
  border-radius: 7px;
  border: 1px solid var(--border-prompt);
  background: var(--bg-surface);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 600;
}

.reader-banner__btn:hover {
  border-color: var(--accent);
}

.mobile-toc-fab {
  display: none;
}

.back-top-btn {
  position: fixed;
  right: 1.25rem;
  bottom: 4.4rem;
  z-index: 30;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-secondary);
  box-shadow: var(--shadow-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.back-top-btn:hover {
  color: var(--text-primary);
  border-color: var(--accent);
}

.mobile-toc-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: var(--backdrop);
}

.mobile-toc-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 70;
  width: min(320px, 86vw);
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
}

.mobile-toc-drawer__head {
  padding: 1rem 1.1rem;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.88rem;
  font-weight: 600;
}

.mobile-toc-close {
  border: 0;
  background: transparent;
  color: var(--text-secondary);
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mobile-toc-drawer__list {
  flex: 1;
  overflow-y: auto;
  padding: 0.8rem 0.75rem 2rem;
}

@media (max-width: 980px) {
  .reader-layout {
    grid-template-columns: minmax(0, 760px);
    padding: 1.6rem 1.1rem 5.5rem;
  }

  .toc-sidebar {
    display: none;
  }

  .mobile-toc-fab {
    position: fixed;
    left: 1.1rem;
    bottom: 1.1rem;
    z-index: 35;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.56rem 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: var(--bg-surface);
    color: var(--text-primary);
    font-size: 0.83rem;
    font-weight: 500;
    box-shadow: var(--shadow-md);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-left-enter-from,
.slide-left-leave-to {
  transform: translateX(-100%);
}
</style>
