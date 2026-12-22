<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, ChevronDown, Clock, RotateCcw, Sparkles } from 'lucide-vue-next'
import {
  ROADMAP_STAGES,
  getAllRoadmapNodeIds,
  getAllRoadmapNodes,
  type FlattenedRoadmapNode
} from '../data/roadmap'
import { useRoadmapProgress, type NodeStatus } from '../composables/useRoadmapProgress'
import RoadmapDrawer from './RoadmapDrawer.vue'

const emit = defineEmits<{
  (e: 'openInGuide', sectionId: string): void
  (e: 'openPrompts'): void
}>()

const allIds = getAllRoadmapNodeIds()
const allNodesMap = new Map(getAllRoadmapNodes().map((n) => [n.id, n]))
const { getStatus, setStatus, cycleStatus, resetAll, stats } = useRoadmapProgress(allIds)

const selectedNodeId = ref<string | null>(null)
const statusFilter = ref<'all' | NodeStatus>('all')

const selectedNode = computed<FlattenedRoadmapNode | null>(() => {
  if (!selectedNodeId.value) return null
  return allNodesMap.get(selectedNodeId.value) ?? null
})

function openNode(id: string) {
  selectedNodeId.value = id
}

function isDimmed(id: string): boolean {
  if (statusFilter.value === 'all') return false
  return getStatus(id) !== statusFilter.value
}

function handleOpenInGuide(sectionId: string) {
  selectedNodeId.value = null
  emit('openInGuide', sectionId)
}
</script>

<template>
  <section class="roadmap-page">
    <div class="roadmap-hero">
      <div class="roadmap-hero__top">
        <div>
          <p class="eyebrow">Trilha interativa</p>
          <h1 class="hero-title">Roadmap de Programação Assistida por IA</h1>
          <p class="hero-desc">
            Clique em qualquer nó para consultar o resumo, copiar prompts prontos ou abrir a seção
            correspondente no guia completo. Use o círculo à direita (ou clique com o botão direito)
            para marcar seu progresso.
          </p>
        </div>

        <div class="hero-actions">
          <button type="button" class="quick-btn" @click="emit('openPrompts')">
            <Sparkles :size="15" />
            <span>Copiar Prompts do SDD</span>
          </button>
        </div>
      </div>

      <div class="progress-panel">
        <div class="progress-panel__meta">
          <div class="progress-stats">
            <span class="progress-percent">{{ stats.percent }}%</span>
            <span class="progress-count">
              {{ stats.done }} de {{ stats.total }} concluídos
              <template v-if="stats.inProgress > 0">
                · {{ stats.inProgress }} em andamento
              </template>
            </span>
          </div>

          <div class="progress-controls">
            <div class="filter-group" role="group" aria-label="Filtrar por status">
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': statusFilter === 'all' }"
                @click="statusFilter = 'all'"
              >
                Todos
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': statusFilter === 'pending' }"
                @click="statusFilter = 'pending'"
              >
                Pendentes
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': statusFilter === 'in_progress' }"
                @click="statusFilter = 'in_progress'"
              >
                Em andamento
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': statusFilter === 'done' }"
                @click="statusFilter = 'done'"
              >
                Concluídos
              </button>
            </div>

            <button
              v-if="stats.done > 0 || stats.inProgress > 0"
              type="button"
              class="reset-btn"
              @click="resetAll"
              title="Limpar progresso salvo"
            >
              <RotateCcw :size="13" />
              <span>Resetar</span>
            </button>
          </div>
        </div>

        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" :style="{ width: `${stats.percent}%` }"></div>
        </div>

        <div class="legend">
          <span class="legend__item">
            <span class="legend__line legend__line--solid"></span>
            Tópico essencial
          </span>
          <span class="legend__item">
            <span class="legend__line legend__line--dashed"></span>
            Complementar / avançado
          </span>
          <span class="legend__item">
            <span class="legend__dot legend__dot--progress"></span>
            Em andamento
          </span>
          <span class="legend__item">
            <span class="legend__dot legend__dot--done"></span>
            Concluído
          </span>
        </div>
      </div>
    </div>

    <!-- Visual Roadmap Canvas (roadmap.sh inspired) -->
    <div class="roadmap-canvas">
      <div class="spine-rail" aria-hidden="true"></div>

      <div
        v-for="(stage, stageIndex) in ROADMAP_STAGES"
        :key="stage.id"
        class="stage-row"
      >
        <!-- Left Branches -->
        <div
          class="branch-col branch-col--left"
          :class="{
            'branch-col--single': stage.leftTopics.length === 1,
            'branch-col--single-recommended':
              stage.leftTopics.length === 1 && stage.leftTopics[0].kind === 'recommended',
            'branch-col--multi': stage.leftTopics.length > 1
          }"
        >
          <div
            v-for="topic in stage.leftTopics"
            :key="topic.id"
            class="branch-item"
            :class="[`branch-item--${topic.kind}`, { 'is-dimmed': isDimmed(topic.id) }]"
          >
            <div
              class="topic-node"
              :class="[
                `topic-node--${getStatus(topic.id)}`,
                `topic-node--${topic.kind}`
              ]"
              role="button"
              tabindex="0"
              @click="openNode(topic.id)"
              @keydown.enter.prevent="openNode(topic.id)"
              @keydown.space.prevent="openNode(topic.id)"
              @contextmenu.prevent="cycleStatus(topic.id)"
            >
              <span class="topic-node__title">{{ topic.title }}</span>
              <button
                type="button"
                class="status-dot"
                :class="`status-dot--${getStatus(topic.id)}`"
                @click.stop="cycleStatus(topic.id)"
                :aria-label="`Alternar status de ${topic.title}`"
                title="Clique para alternar status"
              >
                <Check v-if="getStatus(topic.id) === 'done'" :size="11" :stroke-width="3" />
                <Clock v-else-if="getStatus(topic.id) === 'in_progress'" :size="10" />
              </button>
            </div>
          </div>
        </div>

        <!-- Center Spine Milestone Node -->
        <div class="milestone-col">
          <div
            class="milestone-node"
            :class="[
              `milestone-node--${getStatus(stage.id)}`,
              { 'is-dimmed': isDimmed(stage.id) }
            ]"
            role="button"
            tabindex="0"
            @click="openNode(stage.id)"
            @keydown.enter.prevent="openNode(stage.id)"
            @keydown.space.prevent="openNode(stage.id)"
            @contextmenu.prevent="cycleStatus(stage.id)"
          >
            <div class="milestone-node__head">
              <span class="milestone-node__num">{{ stage.number }}</span>
              <button
                type="button"
                class="status-dot status-dot--on-core"
                :class="`status-dot--${getStatus(stage.id)}`"
                @click.stop="cycleStatus(stage.id)"
                :aria-label="`Alternar status de ${stage.title}`"
                title="Clique para alternar status"
              >
                <Check v-if="getStatus(stage.id) === 'done'" :size="11" :stroke-width="3" />
                <Clock v-else-if="getStatus(stage.id) === 'in_progress'" :size="10" />
              </button>
            </div>
            <h2 class="milestone-node__title">{{ stage.title }}</h2>
            <p class="milestone-node__sub">{{ stage.subtitle }}</p>
          </div>

          <div
            v-if="stageIndex < ROADMAP_STAGES.length - 1"
            class="spine-arrow"
            aria-hidden="true"
          >
            <ChevronDown :size="14" />
          </div>
        </div>

        <!-- Right Branches -->
        <div
          class="branch-col branch-col--right"
          :class="{
            'branch-col--single': stage.rightTopics.length === 1,
            'branch-col--single-recommended':
              stage.rightTopics.length === 1 && stage.rightTopics[0].kind === 'recommended',
            'branch-col--multi': stage.rightTopics.length > 1
          }"
        >
          <div
            v-for="topic in stage.rightTopics"
            :key="topic.id"
            class="branch-item"
            :class="[`branch-item--${topic.kind}`, { 'is-dimmed': isDimmed(topic.id) }]"
          >
            <div
              class="topic-node"
              :class="[
                `topic-node--${getStatus(topic.id)}`,
                `topic-node--${topic.kind}`
              ]"
              role="button"
              tabindex="0"
              @click="openNode(topic.id)"
              @keydown.enter.prevent="openNode(topic.id)"
              @keydown.space.prevent="openNode(topic.id)"
              @contextmenu.prevent="cycleStatus(topic.id)"
            >
              <span class="topic-node__title">{{ topic.title }}</span>
              <button
                type="button"
                class="status-dot"
                :class="`status-dot--${getStatus(topic.id)}`"
                @click.stop="cycleStatus(topic.id)"
                :aria-label="`Alternar status de ${topic.title}`"
                title="Clique para alternar status"
              >
                <Check v-if="getStatus(topic.id) === 'done'" :size="11" :stroke-width="3" />
                <Clock v-else-if="getStatus(topic.id) === 'in_progress'" :size="10" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <RoadmapDrawer
      :node="selectedNode"
      :status="selectedNode ? getStatus(selectedNode.id) : 'pending'"
      @close="selectedNodeId = null"
      @set-status="setStatus"
      @open-in-guide="handleOpenInGuide"
    />
  </section>
</template>

<style scoped>
.roadmap-page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 2.25rem 1.25rem 5rem;
}

.roadmap-hero {
  margin-bottom: 3rem;
}

.roadmap-hero__top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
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
  font-size: clamp(1.65rem, 3vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.18;
}

.hero-desc {
  margin: 0;
  max-width: 660px;
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.quick-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.58rem 0.95rem;
  border-radius: 9px;
  border: 1px solid var(--border-prompt);
  background: var(--bg-prompt);
  color: var(--accent);
  font-size: 0.84rem;
  font-weight: 600;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.quick-btn:hover {
  background: var(--accent-soft-strong);
  border-color: var(--accent);
}

.progress-panel {
  padding: 1rem 1.15rem;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-sm);
}

.progress-panel__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

.progress-stats {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
}

.progress-percent {
  font-size: 1.05rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--text-primary);
}

.progress-count {
  font-size: 0.84rem;
  color: var(--text-secondary);
}

.progress-controls {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.filter-group {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  max-width: 100%;
  gap: 0.25rem;
  padding: 2px;
  border-radius: 8px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
}

.filter-chip {
  padding: 0.24rem 0.6rem;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.76rem;
  font-weight: 500;
}

.filter-chip.is-active {
  background: var(--bg-surface);
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
}

.reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem 0.6rem;
  border-radius: 7px;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.76rem;
}

.reset-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.progress-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: var(--bg-subtle);
  overflow: hidden;
  margin-bottom: 0.85rem;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--status-done);
  transition: width 0.25s ease;
}

.legend {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
  font-size: 0.77rem;
  color: var(--text-muted);
}

.legend__item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.legend__line {
  width: 22px;
  height: 0;
  display: inline-block;
}

.legend__line--solid {
  border-top: 2px solid var(--roadmap-spine);
}

.legend__line--dashed {
  border-top: 2px dashed var(--roadmap-spine);
}

.legend__dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  display: inline-block;
}

.legend__dot--progress {
  background: var(--status-progress);
}

.legend__dot--done {
  background: var(--status-done);
}

/* =====================================================
   ROADMAP.SH-STYLE GRAPH LAYOUT
===================================================== */
.roadmap-canvas {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2.35rem;
  padding: 0.5rem 0;
}

.spine-rail {
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: var(--roadmap-spine);
  opacity: 0.55;
  pointer-events: none;
}

.stage-row {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px minmax(0, 1fr);
  align-items: center;
  gap: 0;
}

.milestone-col {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.milestone-node {
  width: 100%;
  padding: 0.95rem 1.1rem;
  border-radius: 12px;
  border: 1.5px solid var(--roadmap-node-core-border);
  background: var(--roadmap-node-core-bg);
  color: var(--roadmap-node-core-text);
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.18s ease;
}

.milestone-node:hover {
  transform: translateY(-2px);
}

.milestone-node--done {
  border-color: var(--status-done);
}

.milestone-node--in_progress {
  border-color: var(--status-progress);
}

.milestone-node__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.35rem;
}

.milestone-node__num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  opacity: 0.65;
  letter-spacing: 0.05em;
}

.milestone-node__title {
  margin: 0 0 0.2rem;
  font-size: 0.96rem;
  font-weight: 650;
  letter-spacing: -0.015em;
  line-height: 1.28;
}

.milestone-node__sub {
  margin: 0;
  font-size: 0.78rem;
  opacity: 0.72;
  line-height: 1.38;
}

.spine-arrow {
  position: absolute;
  bottom: -1.65rem;
  left: 50%;
  transform: translateX(-50%);
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-strong);
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Branch columns + clean orthogonal elbow connectors */
.branch-col {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.branch-col--left {
  align-items: flex-end;
  padding-right: 40px;
}

.branch-col--right {
  align-items: flex-start;
  padding-left: 40px;
}

/* Horizontal stem from center milestone out to the midpoint rail (20px) */
.branch-col--left::after,
.branch-col--right::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 20px;
  border-top: 1.5px solid var(--roadmap-line);
}

.branch-col--left::after {
  right: 0;
}

.branch-col--right::after {
  left: 0;
}

/* Single branch connects straight across 40px */
.branch-col--single.branch-col--left::after,
.branch-col--single.branch-col--right::after {
  width: 40px;
}

.branch-col--single-recommended.branch-col--left::after,
.branch-col--single-recommended.branch-col--right::after {
  border-top-style: dashed;
}

.branch-item {
  position: relative;
  width: 100%;
  max-width: 320px;
  transition: opacity 0.18s ease;
}

/* Exact per-item vertical rail segments (never overshoots wrapped multi-line nodes) */
.branch-col--multi .branch-item::before {
  content: '';
  position: absolute;
  top: calc(-0.325rem - 1px);
  bottom: calc(-0.325rem - 1px);
  border-left: 1.5px solid var(--roadmap-line);
}

.branch-col--multi .branch-item:first-child::before {
  top: 50%;
}

.branch-col--multi .branch-item:last-child::before {
  bottom: 50%;
}

.branch-col--multi.branch-col--left .branch-item::before {
  right: -20px;
}

.branch-col--multi.branch-col--right .branch-item::before {
  left: -20px;
}

/* Short horizontal arm from vertical rail (20px) into each multi-branch node */
.branch-col--multi .branch-item::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 20px;
  border-top: 1.5px solid var(--roadmap-line);
}

.branch-col--multi .branch-item--recommended::after {
  border-top-style: dashed;
}

.branch-col--multi.branch-col--left .branch-item::after {
  right: -20px;
}

.branch-col--multi.branch-col--right .branch-item::after {
  left: -20px;
}

.topic-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  width: 100%;
  min-height: 46px;
  padding: 0.62rem 0.82rem;
  border-radius: 10px;
  border: 1.5px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, transform 0.15s ease, background-color 0.15s ease;
}

.topic-node--recommended {
  border-style: dashed;
}

.topic-node:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.topic-node--done {
  border-color: var(--status-done-border);
  background: var(--status-done-bg);
}

.topic-node--done .topic-node__title {
  text-decoration: line-through;
  text-decoration-color: var(--status-done);
  opacity: 0.85;
}

.topic-node--in_progress {
  border-color: var(--status-progress-border);
  background: var(--status-progress-bg);
}

.topic-node__title {
  font-size: 0.84rem;
  font-weight: 500;
  line-height: 1.35;
  text-align: left;
}

.status-dot {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  border: 1.5px solid var(--border-strong);
  background: var(--bg-canvas);
  color: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: all 0.15s ease;
}

.status-dot:hover {
  border-color: var(--accent);
}

.status-dot--on-core {
  border-color: rgba(128, 128, 128, 0.55);
  background: transparent;
}

.status-dot--in_progress {
  border-color: var(--status-progress);
  background: var(--status-progress);
  color: #111;
}

.status-dot--done {
  border-color: var(--status-done);
  background: var(--status-done);
  color: #fff;
}

.is-dimmed {
  opacity: 0.24;
}

/* Mobile / Tablet clean left-spine vertical tree */
@media (max-width: 900px) {
  .roadmap-canvas {
    gap: 1.75rem;
    padding-left: 14px;
  }

  .spine-rail {
    left: 22px;
    transform: none;
  }

  .stage-row {
    grid-template-columns: 1fr;
    gap: 0.65rem;
    padding-left: 24px;
  }

  .milestone-col {
    order: 1;
    align-items: stretch;
  }

  .branch-col--left {
    order: 2;
    align-items: stretch;
    padding-right: 0;
    padding-left: 16px;
  }

  .branch-col--right {
    order: 3;
    align-items: stretch;
    padding-left: 16px;
  }

  .branch-col::before,
  .branch-col::after,
  .branch-col--multi .branch-item::before,
  .branch-col--multi .branch-item::after,
  .spine-arrow {
    display: none;
  }

  .branch-item {
    max-width: none;
  }

  .branch-col .branch-item::before {
    content: '';
    display: block;
    position: absolute;
    left: -16px;
    right: auto;
    top: 50%;
    bottom: auto;
    width: 16px;
    border-left: 0;
    border-top: 1.5px solid var(--roadmap-line);
  }

  .branch-col .branch-item--recommended::before {
    border-top-style: dashed;
  }
}
</style>
