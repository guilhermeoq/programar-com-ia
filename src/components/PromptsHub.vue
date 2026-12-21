<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowUpRight, Check, Copy, RotateCcw, SlidersHorizontal } from 'lucide-vue-next'
import {
  PROMPT_TEMPLATES,
  renderPromptText,
  type PromptTemplate,
  type PromptVariables
} from '../data/prompts'
import { useClipboard } from '../composables/useClipboard'

const emit = defineEmits<{
  (e: 'openInGuide', sectionId: string): void
}>()

const { copyText } = useClipboard()

const vars = reactive<PromptVariables>({
  idea: '',
  stack: '',
  projectDir: ''
})

const categoryFilter = ref<'all' | 'sdd' | 'setup' | 'workflow'>('all')
const copiedId = ref<string | null>(null)

const filteredPrompts = computed(() => {
  if (categoryFilter.value === 'all') return PROMPT_TEMPLATES
  return PROMPT_TEMPLATES.filter((p) => p.category === categoryFilter.value)
})

const hasCustomVars = computed(
  () => Boolean(vars.idea.trim() || vars.stack.trim() || vars.projectDir.trim())
)

function clearVars() {
  vars.idea = ''
  vars.stack = ''
  vars.projectDir = ''
}

function getRendered(prompt: PromptTemplate): string {
  return renderPromptText(prompt, vars)
}

async function copyPrompt(prompt: PromptTemplate) {
  const text = getRendered(prompt)
  const ok = await copyText(text, `"${prompt.stepBadge}" copiado para a área de transferência`)
  if (ok) {
    copiedId.value = prompt.id
    window.setTimeout(() => {
      if (copiedId.value === prompt.id) copiedId.value = null
    }, 1800)
  }
}
</script>

<template>
  <section class="prompts-page">
    <header class="prompts-hero">
      <p class="eyebrow">Cópia rápida · Fluxo SDD & Utilitários</p>
      <h1 class="hero-title">Prompts & Instruções Prontas</h1>
      <p class="hero-desc">
        Copie qualquer instrução em um clique ou preencha os campos opcionais abaixo para
        personalizar automaticamente os prompts iniciais e o modelo de <code>AGENTS.md</code>.
      </p>
    </header>

    <!-- Optional Live Personalization Panel -->
    <div class="vars-card">
      <div class="vars-card__head">
        <div class="vars-card__title">
          <SlidersHorizontal :size="15" />
          <span>Personalização rápida (opcional)</span>
        </div>
        <button v-if="hasCustomVars" type="button" class="clear-btn" @click="clearVars">
          <RotateCcw :size="13" />
          <span>Limpar campos</span>
        </button>
      </div>

      <div class="vars-grid">
        <label class="field field--wide">
          <span class="field__label">Ideia inicial do projeto</span>
          <input
            v-model="vars.idea"
            type="text"
            class="field__input"
            placeholder="Ex.: Sistema web para controle de agendamentos de uma clínica odontológica"
          />
        </label>

        <label class="field">
          <span class="field__label">Preferências técnicas / stack (opcional)</span>
          <input
            v-model="vars.stack"
            type="text"
            class="field__input"
            placeholder="Ex.: Vue + TypeScript, FastAPI e SQLite (ou deixe vazio)"
          />
        </label>

        <label class="field">
          <span class="field__label">Nome da pasta do projeto</span>
          <input
            v-model="vars.projectDir"
            type="text"
            class="field__input mono"
            placeholder="meu-projeto"
          />
        </label>
      </div>
    </div>

    <!-- Category Filters -->
    <div class="filter-bar" role="tablist" aria-label="Filtrar categoria de instruções">
      <button
        type="button"
        class="cat-btn"
        :class="{ 'is-active': categoryFilter === 'all' }"
        @click="categoryFilter = 'all'"
      >
        Todos ({{ PROMPT_TEMPLATES.length }})
      </button>
      <button
        type="button"
        class="cat-btn"
        :class="{ 'is-active': categoryFilter === 'sdd' }"
        @click="categoryFilter = 'sdd'"
      >
        Prompts do Passo a Passo (SDD)
      </button>
      <button
        type="button"
        class="cat-btn"
        :class="{ 'is-active': categoryFilter === 'setup' }"
        @click="categoryFilter = 'setup'"
      >
        Setup & AGENTS.md
      </button>
      <button
        type="button"
        class="cat-btn"
        :class="{ 'is-active': categoryFilter === 'workflow' }"
        @click="categoryFilter = 'workflow'"
      >
        Base Existente & Depuração
      </button>
    </div>

    <!-- Cards -->
    <div class="cards-list">
      <article v-for="prompt in filteredPrompts" :key="prompt.id" class="prompt-card">
        <div class="prompt-card__top">
          <div class="prompt-card__info">
            <span class="prompt-badge">{{ prompt.stepBadge }}</span>
            <h2 class="prompt-title">{{ prompt.title }}</h2>
            <p class="prompt-when">{{ prompt.whenToUse }}</p>
          </div>

          <div class="prompt-card__actions">
            <button
              type="button"
              class="copy-primary"
              :class="{ 'is-copied': copiedId === prompt.id }"
              @click="copyPrompt(prompt)"
            >
              <Check v-if="copiedId === prompt.id" :size="15" />
              <Copy v-else :size="15" />
              <span>{{ copiedId === prompt.id ? 'Copiado!' : 'Copiar instrução' }}</span>
            </button>

            <button
              type="button"
              class="guide-link-btn"
              @click="emit('openInGuide', prompt.sectionId)"
              title="Abrir explicação completa no Guia"
            >
              <span>Ver no Guia</span>
              <ArrowUpRight :size="14" />
            </button>
          </div>
        </div>

        <pre class="prompt-code"><code>{{ getRendered(prompt) }}</code></pre>
      </article>
    </div>
  </section>
</template>

<style scoped>
.prompts-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2.25rem 1.25rem 5rem;
}

.prompts-hero {
  margin-bottom: 1.75rem;
}

.eyebrow {
  margin: 0 0 0.45rem;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent);
}

.hero-title {
  margin: 0 0 0.55rem;
  font-size: clamp(1.65rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.hero-desc {
  margin: 0;
  max-width: 680px;
  font-size: 0.93rem;
  color: var(--text-secondary);
}

.hero-desc code {
  font-size: 0.86em;
  padding: 0.1rem 0.35rem;
  border-radius: 5px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
}

.vars-card {
  padding: 1.05rem 1.15rem;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-sm);
  margin-bottom: 1.5rem;
}

.vars-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
}

.vars-card__title {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-primary);
}

.clear-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  padding: 0.22rem 0.55rem;
  font-size: 0.76rem;
}

.clear-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.vars-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 0.75rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
}

.field--wide {
  grid-column: 1 / -1;
}

.field__label {
  font-size: 0.76rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.field__input {
  width: 100%;
  padding: 0.52rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 0.86rem;
  transition: border-color 0.15s ease;
}

.field__input:focus {
  outline: none;
  border-color: var(--accent);
}

.filter-bar {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-bottom: 1.4rem;
}

.cat-btn {
  padding: 0.38rem 0.78rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.15s ease;
}

.cat-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.cat-btn.is-active {
  border-color: var(--roadmap-node-core-border);
  background: var(--roadmap-node-core-bg);
  color: var(--roadmap-node-core-text);
}

.cards-list {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.prompt-card {
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.prompt-card__top {
  padding: 1.05rem 1.15rem;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.prompt-badge {
  display: inline-block;
  padding: 0.14rem 0.52rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.prompt-title {
  margin: 0 0 0.3rem;
  font-size: 1.02rem;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.prompt-when {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.prompt-card__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.45rem;
  flex-shrink: 0;
}

.copy-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.88rem;
  border-radius: 8px;
  border: 0;
  background: var(--roadmap-node-core-bg);
  color: var(--roadmap-node-core-text);
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  transition: opacity 0.15s ease, background-color 0.15s ease;
}

.copy-primary:hover {
  opacity: 0.9;
}

.copy-primary.is-copied {
  background: var(--status-done);
  color: #fff;
}

.guide-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.35rem;
  border: 0;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.78rem;
}

.guide-link-btn:hover {
  color: var(--accent);
}

.prompt-code {
  margin: 0;
  padding: 1rem 1.15rem;
  background: var(--bg-prompt);
  font-size: 0.84rem;
  line-height: 1.62;
  color: var(--text-primary);
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
}

@media (max-width: 720px) {
  .vars-grid {
    grid-template-columns: 1fr;
  }

  .prompt-card__top {
    flex-direction: column;
  }

  .prompt-card__actions {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
