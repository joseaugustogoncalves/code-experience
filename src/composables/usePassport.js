import { ref, computed, watch } from 'vue'
import { activities } from '../data/activities'

const STORAGE_KEY = 'code-experience-passport-v1'

// Carregar as atividades concluídas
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

// Estado partilhado entre todos os componentes
const completedActivities = ref(loadPassport())

// Guardar automaticamente as alterações
watch(
  completedActivities,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true, flush: 'sync' },
)

export function usePassport() {
  // Número total de atividades disponíveis
  const totalActivities = activities.length

  // Número de atividades concluídas
  const completedCount = computed(() => completedActivities.value.length)

  // Pontuação máxima disponível
  const maxPoints = computed(() =>
    activities.reduce((total, activity) => {
      return total + activity.points
    }, 0),
  )

  // Pontuação conquistada pelo participante
  const totalPoints = computed(() =>
    activities.reduce((total, activity) => {
      return completedActivities.value.includes(activity.id) ? total + activity.points : total
    }, 0),
  )

  // Percentagem de atividades concluídas
  const progress = computed(() => {
    if (totalActivities === 0) return 0

    return Math.round((completedCount.value / totalActivities) * 100)
  })

  // Verificar se todas as atividades foram concluídas
  const isMaster = computed(() => totalActivities > 0 && completedCount.value === totalActivities)

  // Número de atividades por concluir
  const remainingActivities = computed(() => totalActivities - completedCount.value)

  // Verificar se uma atividade está concluída
  function isCompleted(id) {
    return completedActivities.value.includes(id)
  }

  // Marcar uma atividade como concluída
  function completeActivity(id) {
    const exists = activities.some((activity) => activity.id === id)

    if (!exists || isCompleted(id)) {
      return false
    }

    completedActivities.value.push(id)

    return true
  }

  // Reiniciar o passaporte digital
  function resetPassport() {
    completedActivities.value = []
  }

  return {
    completedActivities,
    completedCount,
    totalActivities,
    remainingActivities,
    totalPoints,
    maxPoints,
    progress,
    isMaster,
    isCompleted,
    completeActivity,
    resetPassport,
  }
}
