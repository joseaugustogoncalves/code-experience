import { ref, computed, watch } from 'vue'
import { activities } from '../data/activities'

const STORAGE_KEY = 'code-experience-passport-v1'

function loadPassport() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')

    return Array.isArray(saved)
      ? [...new Set(saved)].filter((id) => activities.some((activity) => activity.id === id))
      : []
  } catch {
    return []
  }
}

const completedActivities = ref(loadPassport())

watch(
  completedActivities,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true, flush: 'sync' },
)

export function usePassport() {
  const totalActivities = activities.length

  const completedCount = computed(() => completedActivities.value.length)

  const totalPoints = computed(() =>
    activities.reduce((total, activity) => {
      return completedActivities.value.includes(activity.id) ? total + activity.points : total
    }, 0),
  )

  const progress = computed(() => Math.round((completedCount.value / totalActivities) * 100))

  const isMaster = computed(() => completedCount.value === totalActivities)

  function isCompleted(id) {
    return completedActivities.value.includes(id)
  }

  function completeActivity(id) {
    const exists = activities.some((activity) => activity.id === id)

    if (exists && !isCompleted(id)) {
      completedActivities.value.push(id)
    }
  }

  function resetPassport() {
    completedActivities.value = []
  }

  return {
    completedActivities,
    completedCount,
    totalActivities,
    totalPoints,
    progress,
    isMaster,
    isCompleted,
    completeActivity,
    resetPassport,
  }
}
