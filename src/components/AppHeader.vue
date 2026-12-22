<script setup lang="ts">
import { BookOpen, Map, Moon, Search, Sparkles, Sun } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme'

export type AppView = 'roadmap' | 'guide' | 'prompts'

defineProps<{
  activeView: AppView
}>()

const emit = defineEmits<{
  (e: 'update:activeView', view: AppView): void
  (e: 'openSearch'): void
}>()

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <button
        type="button"
        class="brand"
        @click="emit('update:activeView', 'roadmap')"
        aria-label="Início — Guia de Programação com IA"
      >
        <span class="brand__dot" aria-hidden="true"></span>
        <span class="brand__text">Programação<span class="brand__sub"> · Assistida por IA</span></span>
      </button>

      <nav class="nav" aria-label="Navegação principal">
        <button
          type="button"
          class="nav__item"
          :class="{ 'is-active': activeView === 'roadmap' }"
          @click="emit('update:activeView', 'roadmap')"
        >
          <Map :size="15" />
          <span>Roadmap</span>
        </button>

        <button
          type="button"
          class="nav__item"
          :class="{ 'is-active': activeView === 'guide' }"
          @click="emit('update:activeView', 'guide')"
        >
          <BookOpen :size="15" />
          <span>Guia</span>
        </button>

        <button
          type="button"
          class="nav__item"
          :class="{ 'is-active': activeView === 'prompts' }"
          @click="emit('update:activeView', 'prompts')"
        >
          <Sparkles :size="15" />
          <span>Prompts</span>
        </button>
      </nav>

      <div class="actions">
        <button
          type="button"
          class="search-trigger"
          @click="emit('openSearch')"
          aria-label="Buscar no guia (Ctrl+K)"
        >
          <Search :size="15" />
          <span class="search-trigger__label">Buscar</span>
          <kbd class="search-trigger__kbd">Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="icon-btn"
          @click="toggleTheme"
          :aria-label="theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'"
          :title="theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'"
        >
          <Moon v-if="theme === 'light'" :size="16" />
          <Sun v-else :size="16" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  min-height: var(--header-height);
  background: var(--header-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
}

.header__inner {
  max-width: 1240px;
  min-height: var(--header-height);
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  border: 0;
  background: transparent;
  padding: 0.25rem 0;
  font-size: 0.92rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  white-space: nowrap;
}

.brand__text {
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand__dot {
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 3px;
  background: var(--accent);
  display: inline-block;
}

.brand__sub {
  font-weight: 400;
  color: var(--text-muted);
}

.nav {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 9px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  gap: 2px;
  flex-shrink: 0;
}

.nav__item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.36rem 0.82rem;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.nav__item:hover {
  color: var(--text-primary);
}

.nav__item.is-active {
  background: var(--bg-surface);
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.search-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 34px;
  padding: 0 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.82rem;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.search-trigger:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.search-trigger__kbd {
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 500;
  padding: 0.08rem 0.35rem;
  border-radius: 4px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  color: var(--text-muted);
}

.icon-btn {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.icon-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

@media (max-width: 860px) {
  .brand__sub,
  .search-trigger__label,
  .search-trigger__kbd {
    display: none;
  }

  .search-trigger {
    width: 34px;
    padding: 0;
  }

  .header__inner {
    padding: 0 0.9rem;
    gap: 0.65rem;
  }
}

@media (max-width: 680px) {
  .header__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    row-gap: 0.5rem;
    column-gap: 0.5rem;
    padding: 0.55rem 0.85rem 0.6rem;
  }

  .brand {
    grid-column: 1;
    grid-row: 1;
    font-size: 0.9rem;
  }

  .brand__sub {
    display: inline;
  }

  .actions {
    grid-column: 2;
    grid-row: 1;
    gap: 0.4rem;
  }

  .nav {
    grid-column: 1 / -1;
    grid-row: 2;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .nav__item {
    width: 100%;
    padding: 0.38rem 0.45rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 390px) {
  .brand__sub {
    display: none;
  }

  .nav__item {
    gap: 0.3rem;
    font-size: 0.78rem;
  }
}
</style>
