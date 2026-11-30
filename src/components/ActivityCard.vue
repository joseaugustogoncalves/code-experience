<script setup>
import {
  LockKeyhole,
  Box,
  PersonStanding,
  Palette,
  ChevronRight,
  CheckCircle,
  Smartphone,
  MapPin,
} from 'lucide-vue-next'

import { usePassport } from '../composables/usePassport'

defineProps({
  activity: {
    type: Object,
    required: true,
  },
})

const { isCompleted } = usePassport()

const icons = {
  lock: LockKeyhole,
  ar: Box,
  motion: PersonStanding,
  wall: Palette,
}
</script>

<template>
  <RouterLink
    :to="activity.route"
    class="activity-card"
    :style="{
      '--activity-color': activity.color,
      '--activity-background': activity.background,
    }"
  >
    <div class="activity-card-icon">
      <component :is="icons[activity.icon]" :size="36" :stroke-width="1.7" />
    </div>

    <div class="activity-card-content">
      <div class="activity-type">
        <Smartphone v-if="activity.type === 'mobile'" :size="13" />

        <MapPin v-else :size="13" />

        {{ activity.type === 'mobile' ? 'No teu telemóvel' : 'Atividade presencial' }}
      </div>

      <h3>{{ activity.title }}</h3>

      <p>{{ activity.description }}</p>

      <span v-if="isCompleted(activity.id)" class="completed-label">
        <CheckCircle :size="15" />
        Concluída
      </span>

      <span v-else class="activity-points"> +{{ activity.points }} XP </span>
    </div>

    <ChevronRight :size="22" class="activity-arrow" />
  </RouterLink>
</template>
