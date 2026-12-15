import { ref, computed, watch } from 'vue'
import { activities } from '../data/activities'

/* ========================================
   CONFIGURAÇÃO
======================================== */

const STORAGE_KEY = 'code-experience-passport-v1'

const ID_ALIASES = {
  escape: 'escape-room',
  ar: 'patrono-ar',
  motion: 'motion-gaming',
  wall: 'digital-wall',
}

const LEVELS = [
  { name: 'ROOKIE', points: 0 },
  { name: 'EXPLORER', points: 200 },
  { name: 'HACKER', points: 400 },
  { name: 'EXPERT', points: 600 },
  { name: 'ELITE', points: 800 },
  { name: 'CODE MASTER', points: 1000 },
]

/* ========================================
   NORMALIZAÇÃO DOS IDS
======================================== */

function normalizeId(id) {
  return ID_ALIASES[id] ?? id
}

function getActivity(id) {
  const normalizedId = normalizeId(id)

  return activities.find((activity) => activity.id === normalizedId)
}

function getActivityPoints(activity) {
  const points = Number(activity?.points ?? activity?.xp ?? 0)

  return Number.isFinite(points) && points >= 0 ? points : 0
}

/* ========================================
   LOCAL STORAGE
======================================== */

function loadPassport() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')

    if (!Array.isArray(saved)) {
      return []
    }

    return [
      ...new Set(
        saved
          .filter((id) => typeof id === 'string')
          .map(normalizeId)
          .filter((id) => Boolean(getActivity(id))),
      ),
    ]
  } catch (error) {
    console.error('Erro ao carregar passaporte:', error)

    return []
  }
}

const completedActivities = ref(loadPassport())

function savePassport() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedActivities.value))
  } catch (error) {
    console.error('Erro ao guardar passaporte:', error)
  }
}

watch(completedActivities, savePassport, {
  deep: true,
  flush: 'sync',
})

// Guarda também os IDs migrados.
savePassport()

/* ========================================
   ESTADO PARTILHADO
======================================== */

const totalActivities = activities.length

const completedCount = computed(() => {
  return completedActivities.value.length
})

const remainingActivities = computed(() => {
  return Math.max(0, totalActivities - completedCount.value)
})

/* ========================================
   PONTOS
======================================== */

const maxPoints = computed(() => {
  return activities.reduce((total, activity) => {
    return total + getActivityPoints(activity)
  }, 0)
})

const totalPoints = computed(() => {
  return activities.reduce((total, activity) => {
    if (!completedActivities.value.includes(activity.id)) {
      return total
    }

    return total + getActivityPoints(activity)
  }, 0)
})

/* ========================================
   PROGRESSO
======================================== */

const progress = computed(() => {
  if (totalActivities === 0) {
    return 0
  }

  return Math.round((completedCount.value / totalActivities) * 100)
})

const isMaster = computed(() => {
  return totalActivities > 0 && completedCount.value === totalActivities
})

/* ========================================
   NÍVEIS
======================================== */

const currentLevel = computed(() => {
  let index = 0

  LEVELS.forEach((level, levelIndex) => {
    if (totalPoints.value >= level.points) {
      index = levelIndex
    }
  })

  return index + 1
})

const levelName = computed(() => {
  return LEVELS[currentLevel.value - 1].name
})

const nextLevel = computed(() => {
  return LEVELS[currentLevel.value] ?? null
})

const pointsToNextLevel = computed(() => {
  if (!nextLevel.value) {
    return 0
  }

  return Math.max(0, nextLevel.value.points - totalPoints.value)
})

/* ========================================
   VALIDAÇÃO DE ATIVIDADES
======================================== */

function isCompleted(id) {
  return completedActivities.value.includes(normalizeId(id))
}

function completeActivity(id) {
  const activity = getActivity(id)

  if (!activity) {
    console.error('ID de atividade inválido:', id)

    return false
  }

  if (isCompleted(activity.id)) {
    return true
  }

  completedActivities.value.push(activity.id)

  console.log('Atividade concluída:', activity.id)
  console.log('XP atual:', totalPoints.value)

  return true
}

/* ========================================
   VALIDAÇÃO DOS QR CODES
======================================== */

function validateQRCode(id, decodedText) {
  const activity = getActivity(id)

  if (!activity || !activity.qrCode) {
    return false
  }

  const scannedCode = String(decodedText ?? '').trim()

  const expectedCode = activity.qrCode.trim()

  if (scannedCode !== expectedCode) {
    console.warn('QR Code incorreto:', scannedCode)

    return false
  }

  return completeActivity(activity.id)
}

/* ========================================
   RESET
======================================== */

function resetPassport() {
  completedActivities.value = []
}

/* ========================================
   COMPOSABLE
======================================== */

export function usePassport() {
  return {
    completedActivities,
    completedCount,
    totalActivities,
    remainingActivities,

    totalPoints,
    maxPoints,
    progress,

    currentLevel,
    levelName,
    nextLevel,
    pointsToNextLevel,

    isMaster,
    isCompleted,
    completeActivity,
    validateQRCode,
    getActivity,
    resetPassport,
  }
}
