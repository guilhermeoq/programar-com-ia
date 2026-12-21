import { computed, ref, watch } from 'vue'

export type NodeStatus = 'pending' | 'in_progress' | 'done'

const STORAGE_KEY = 'ai-guide-roadmap-progress-v1'

function loadProgress(): Record<string, NodeStatus> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw) as Record<string, NodeStatus>
    }
  } catch {
    // ignore invalid json
  }
  return {}
}

const progressMap = ref<Record<string, NodeStatus>>(loadProgress())

watch(
  progressMap,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch {
      // ignore storage errors
    }
  },
  { deep: true }
)

export function useRoadmapProgress(allNodeIds: string[]) {
  function getStatus(id: string): NodeStatus {
    return progressMap.value[id] ?? 'pending'
  }

  function setStatus(id: string, status: NodeStatus) {
    if (status === 'pending') {
      const next = { ...progressMap.value }
      delete next[id]
      progressMap.value = next
    } else {
      progressMap.value = { ...progressMap.value, [id]: status }
    }
  }

  function cycleStatus(id: string) {
    const current = getStatus(id)
    const next: NodeStatus =
      current === 'pending' ? 'in_progress' : current === 'in_progress' ? 'done' : 'pending'
    setStatus(id, next)
  }

  function resetAll() {
    progressMap.value = {}
  }

  const stats = computed(() => {
    let done = 0
    let inProgress = 0
    for (const id of allNodeIds) {
      const st = progressMap.value[id] ?? 'pending'
      if (st === 'done') done++
      else if (st === 'in_progress') inProgress++
    }
    const total = allNodeIds.length
    const percent = total > 0 ? Math.round((done / total) * 100) : 0
    return {
      total,
      done,
      inProgress,
      pending: total - done - inProgress,
      percent
    }
  })

  return {
    progressMap,
    getStatus,
    setStatus,
    cycleStatus,
    resetAll,
    stats
  }
}
