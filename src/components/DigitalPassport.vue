<script setup>
import {
  ContactRound,
  Trophy,
  LockKeyhole,
  Box,
  PersonStanding,
  Palette,
  CheckCircle,
} from 'lucide-vue-next'

import { activities } from '../data/activities'
import { usePassport } from '../composables/usePassport'

const { completedCount, totalActivities, totalPoints, progress, isMaster, isCompleted } =
  usePassport()

const icons = {
  lock: LockKeyhole,
  ar: Box,
  motion: PersonStanding,
  wall: Palette,
}
</script>

<template>
  <section class="passport">
    <div class="passport-heading">
      <div class="passport-icon">
        <ContactRound :size="30" />
      </div>

      <div>
        <h2>Passaporte Digital</h2>
        <p>Explorador tecnológico</p>
      </div>
    </div>

    <div class="passport-stats">
      <div>
        <small>Pontuação</small>
        <strong>{{ totalPoints }} XP</strong>
      </div>

      <div>
        <small>Experiências concluídas</small>
        <strong> {{ completedCount }} / {{ totalActivities }} </strong>
      </div>
    </div>

    <div
      class="progress-track"
      role="progressbar"
      aria-label="Progresso do passaporte"
      :aria-valuenow="progress"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="progress-value" :style="{ width: progress + '%' }"></div>
    </div>

    <div class="passport-badges">
      <RouterLink
        v-for="activity in activities"
        :key="activity.id"
        :to="activity.route"
        class="passport-badge"
      >
        <div
          class="badge-icon"
          :class="{ completed: isCompleted(activity.id) }"
          :style="{
            color: activity.color,
            background: activity.background,
          }"
        >
          <component
            :is="isCompleted(activity.id) ? CheckCircle : icons[activity.icon]"
            :size="26"
          />
        </div>

        <small>{{ activity.title }}</small>
      </RouterLink>
    </div>

    <div v-if="isMaster" class="master-message">
      <Trophy :size="30" />

      <div>
        <strong>CODE EXPERIENCE MASTER</strong>
        <p>Concluíste todas as experiências!</p>
      </div>
    </div>
  </section>
</template>
