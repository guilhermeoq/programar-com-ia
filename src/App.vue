<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import guideRaw from '../README.md?raw'
import { parseGuideMarkdown } from './utils/markdown'
import AppHeader, { type AppView } from './components/AppHeader.vue'
import RoadmapView from './components/RoadmapView.vue'
import GuideReader from './components/GuideReader.vue'
import PromptsHub from './components/PromptsHub.vue'
import SearchModal from './components/SearchModal.vue'
import CopyToast from './components/CopyToast.vue'

const parsedGuide = parseGuideMarkdown(guideRaw)

const activeView = ref<AppView>('roadmap')
const targetSectionId = ref<string | null>(null)
const searchOpen = ref(false)

function handleSwitchView(view: AppView) {
  activeView.value = view
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}

function openGuideSection(sectionId: string) {
  activeView.value = 'guide'
  targetSectionId.value = sectionId
}

function handleGlobalKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
  } else if (event.key === 'Escape' && searchOpen.value) {
    searchOpen.value = false
  }
}

onMounted(() => {
  // Support direct hash navigation on page load
  const initialHash = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  if (initialHash) {
    activeView.value = 'guide'
    targetSectionId.value = initialHash
  }
  window.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <div class="app-shell">
    <AppHeader
      :active-view="activeView"
      @update:active-view="handleSwitchView"
      @open-search="searchOpen = true"
    />

    <div class="app-content">
      <RoadmapView
        v-if="activeView === 'roadmap'"
        @open-in-guide="openGuideSection"
        @open-prompts="handleSwitchView('prompts')"
      />

      <GuideReader
        v-else-if="activeView === 'guide'"
        :guide="parsedGuide"
        :target-section-id="targetSectionId"
        @section-handled="targetSectionId = null"
        @open-roadmap="handleSwitchView('roadmap')"
        @open-prompts="handleSwitchView('prompts')"
      />

      <PromptsHub
        v-else
        @open-in-guide="openGuideSection"
      />
    </div>

    <footer class="app-footer">
      <div class="app-footer__inner">
        <span>Guia Prático de Programação Assistida por IA</span>
        <span class="app-footer__sep">·</span>
        <span>Atalho: <kbd>Ctrl K</kbd> para buscar</span>
      </div>
    </footer>

    <SearchModal
      :open="searchOpen"
      :toc="parsedGuide.toc"
      @close="searchOpen = false"
      @select-guide-section="openGuideSection"
      @select-roadmap="handleSwitchView('roadmap')"
      @select-prompts="handleSwitchView('prompts')"
    />

    <CopyToast />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
}

.app-content {
  flex: 1;
}

.app-footer {
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.app-footer__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 1.15rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  font-size: 0.78rem;
  color: var(--text-muted);
  text-align: center;
}

.app-footer__inner code,
.app-footer__inner kbd {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  padding: 0.08rem 0.35rem;
  border-radius: 4px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-secondary);
}

@media (max-width: 640px) {
  .app-footer__sep {
    display: none;
  }
}
</style>
