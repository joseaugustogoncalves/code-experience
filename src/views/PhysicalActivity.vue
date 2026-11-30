<script setup>
import { ref } from 'vue'

import {
  PersonStanding,
  Palette,
  MapPin,
  Clock,
  Info,
  QrCode,
  Trophy,
  CheckCircle,
} from 'lucide-vue-next'

import QRScanner from './QRScanner.vue'
import { usePassport } from '../composables/usePassport'

const props = defineProps({
  activity: {
    type: Object,
    required: true,
  },
})

const scannerOpen = ref(false)
const showSuccess = ref(false)

const { completeActivity, isCompleted } = usePassport()

function finishActivity() {
  scannerOpen.value = false

  if (!isCompleted(props.activity.id)) {
    completeActivity(props.activity.id)
    showSuccess.value = true
  }
}
</script>

<template>
  <main class="page-container">
    <section
      class="activity-hero"
      :style="{
        background: activity.background,
        color: activity.color,
      }"
    >
      <span class="hero-number"> EXPERIÊNCIA {{ activity.number }} </span>

      <PersonStanding v-if="activity.icon === 'motion'" :size="80" :stroke-width="1.3" />

      <Palette v-else :size="80" :stroke-width="1.3" />

      <h1>{{ activity.title }}</h1>
      <p>{{ activity.subtitle }}</p>
    </section>

    <section class="activity-details">
      <h2>Sobre a atividade</h2>

      <p>{{ activity.description }}</p>

      <div class="info-item">
        <MapPin />

        <div>
          <strong>Local</strong>
          <p>{{ activity.location }}</p>
        </div>
      </div>

      <div class="info-item">
        <Clock />

        <div>
          <strong>Duração</strong>
          <p>{{ activity.duration }}</p>
        </div>
      </div>

      <div class="info-item">
        <Info />

        <div>
          <strong>Como participar?</strong>
          <p>{{ activity.instructions }}</p>
        </div>
      </div>

      <div v-if="isCompleted(activity.id)" class="completed-banner">
        <CheckCircle />
        Atividade concluída
      </div>

      <button v-else class="primary-button" @click="scannerOpen = true">
        <QrCode :size="22" />
        Ler QR Code e finalizar
      </button>

      <RouterLink to="/" class="secondary-button"> Voltar ao passaporte </RouterLink>
    </section>

    <QRScanner
      v-if="scannerOpen"
      :expected-code="activity.qrCode"
      @success="finishActivity"
      @close="scannerOpen = false"
    />

    <Teleport to="body">
      <div v-if="showSuccess" class="modal-overlay">
        <section
          class="success-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Atividade concluída"
        >
          <div class="trophy-icon">
            <Trophy :size="58" />
          </div>

          <h2>Atividade concluída!</h2>

          <p>A tua participação foi registada no passaporte digital.</p>

          <strong class="reward-points"> +{{ activity.points }} XP </strong>

          <RouterLink to="/" class="primary-button" @click="showSuccess = false">
            Voltar ao passaporte
          </RouterLink>
        </section>
      </div>
    </Teleport>
  </main>
</template>
