<script setup>
import { ref, computed } from 'vue'

import {
  Monitor,
  MapPin,
  QrCode,
  ArrowRight,
  CheckCircle,
  X,
  Info,
  Terminal,
} from 'lucide-vue-next'

import MissionLayout from './MissionLayout.vue'
import QRScanner from './QRScanner.vue'

import { usePassport } from '../composables/usePassport'

const props = defineProps({
  missionId: {
    type: String,
    required: true,
  },
  number: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  icon: {
    type: [Object, Function],
    required: true,
  },
  heading: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  details: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    required: true,
  },
  qrCode: {
    type: String,
    default: '',
  },
  steps: {
    type: Array,
    required: true,
  },
})

const {
  isCompleted,
  validateQRCode,
  getActivity,
} = usePassport()

const scannerOpen = ref(false)
const feedback = ref('')

const activity = computed(() => {
  return getActivity(props.missionId)
})

const points = computed(() => {
  const value = Number(activity.value?.points ?? 0)

  return Number.isFinite(value) ? value : 0
})

const completed = computed(() => {
  return isCompleted(props.missionId)
})

/* ========================================
   SCANNER
======================================== */

function openScanner() {
  if (completed.value) {
    return
  }

  feedback.value = ''
  scannerOpen.value = true
}

function closeScanner() {
  scannerOpen.value = false
  feedback.value = ''
}

/* ========================================
   VALIDAR QR CODE
======================================== */

function handleScan(decodedText) {
  if (!scannerOpen.value || completed.value) {
    return
  }

  console.log('QR lido:', decodedText)
  console.log('Mission ID:', props.missionId)

  const valid = validateQRCode(
    props.missionId,
    decodedText
  )

  if (!valid) {
    feedback.value =
      'QR Code inválido para esta missão. Tenta novamente.'

    return
  }

  closeScanner()
}
</script>

<template>
  <MissionLayout
    :mission-id="missionId"
    :number="number"
    :title="title"
    :subtitle="subtitle"
    :color="color"
    :icon="icon"
  >

    <div class="physical-grid">

      <!-- INFORMAÇÕES -->

      <section class="physical-information">

        <div class="physical-badge">
          <Monitor :size="18" />
          ATIVIDADE PRESENCIAL
        </div>

        <span class="section-label">
          ABOUT_THE_MISSION
        </span>

        <h2>{{ heading }}</h2>

        <p>{{ description }}</p>

        <p v-if="details">
          {{ details }}
        </p>

        <div class="physical-notice">
          <Info :size="24" />

          <span>
            Esta atividade realiza-se presencialmente.
            Utiliza o telemóvel para validar a missão
            depois de participares.
          </span>
        </div>

        <div class="physical-location">

          <div class="location-icon">
            <MapPin :size="28" />
          </div>

          <div>
            <span>MISSION LOCATION</span>
            <strong>{{ location }}</strong>
          </div>

        </div>

        <h3>COMO PARTICIPAR_</h3>

        <div class="physical-steps">

          <div
            v-for="(step, index) in steps"
            :key="index"
            class="physical-step"
          >

            <div class="step-number">
              {{ String(index + 1).padStart(2, '0') }}
            </div>

            <div>
              <strong>{{ step.title }}</strong>
              <p>{{ step.description }}</p>
            </div>

          </div>

        </div>

      </section>

      <!-- VALIDAÇÃO -->

      <aside class="validation-panel">

        <span class="validation-label">
          VALIDATE_MISSION
        </span>

        <template v-if="!completed">

          <QrCode
            :size="64"
            class="validation-icon"
          />

          <h2>JÁ PARTICIPASTE?</h2>

          <p>
            Lê o QR Code disponibilizado no local
            para desbloquear a tua recompensa.
          </p>

          <div class="reward">
            +{{ points }} XP
          </div>

          <button
            type="button"
            class="validation-button"
            @click="openScanner"
          >
            <QrCode :size="22" />
            LER QR CODE
          </button>

        </template>

        <template v-else>

          <CheckCircle
            :size="64"
            class="completed-icon"
          />

          <h2>MISSION COMPLETED_</h2>

          <p>
            Os teus pontos já estão registados
            no Digital Passport.
          </p>

          <div class="reward completed-reward">
            +{{ points }} XP
          </div>

          <RouterLink
            to="/"
            class="validation-button"
          >
            VOLTAR AO PASSAPORTE
            <ArrowRight :size="20" />
          </RouterLink>

        </template>

      </aside>

    </div>

    <!-- SCANNER FULLSCREEN -->

    <Teleport to="body">

      <section
        v-if="scannerOpen"
        class="scanner-overlay"
        :style="{ '--mission-color': color }"
        role="dialog"
        aria-modal="true"
        aria-label="Leitor de QR Code"
      >

        <header class="scanner-header">

          <div class="scanner-title">
            <Terminal :size="22" />
            QR_VALIDATION_
          </div>

          <button
            type="button"
            class="scanner-close"
            aria-label="Fechar leitor"
            @click="closeScanner"
          >
            <X :size="26" />
          </button>

        </header>

        <main class="scanner-content">

          <h2>SCAN THE CODE_</h2>

          <p>
            Aponta a câmara para o QR Code
            disponibilizado na atividade.
          </p>

          <QRScanner @scan="handleScan" />

          <div
            v-if="feedback"
            class="scanner-feedback"
            role="status"
          >
            {{ feedback }}
          </div>

        </main>

      </section>

    </Teleport>

  </MissionLayout>
</template>

<style scoped>
.physical-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: start;
  gap: 32px;
}

.physical-information {
  min-width: 0;
}

.physical-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 14px;
  margin-bottom: 24px;

  background: var(--mission-color);
  color: #10233b;

  border: 2px solid #10233b;
  box-shadow: 3px 3px 0 #10233b;

  font-family: var(--font-code, monospace);
  font-size: 11px;
  font-weight: 700;
}

.section-label {
  display: block;

  color: #64748b;

  font-family: var(--font-code, monospace);
  font-size: 11px;
}

.physical-information h2 {
  margin-block: 16px;

  font-family: var(--font-heading, sans-serif);
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.05;
}

.physical-information p {
  color: #52647a;
  font-size: 15px;
  line-height: 1.7;
}

.physical-notice {
  display: flex;
  align-items: center;
  gap: 16px;

  margin-block: 24px;
  padding: 18px;

  background: #f1f5f9;

  border-left: 4px solid var(--mission-color);

  font-size: 14px;
  line-height: 1.6;
}

.physical-notice svg {
  flex-shrink: 0;
}

.physical-location {
  display: flex;
  align-items: center;
  gap: 16px;

  margin-block: 24px;
  padding: 18px;

  border: 2px solid #10233b;
}

.location-icon {
  display: grid;
  place-items: center;

  width: 52px;
  height: 52px;

  flex-shrink: 0;

  background: var(--mission-color);
  color: #10233b;
}

.physical-location span,
.physical-location strong {
  display: block;
}

.physical-location span {
  margin-bottom: 8px;

  color: #64748b;

  font-family: var(--font-code, monospace);
  font-size: 10px;
}

.physical-information h3 {
  margin-block: 28px 16px;
}

.physical-steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.physical-step {
  display: flex;
  align-items: flex-start;
  gap: 16px;

  padding: 18px;

  background: #f1f5f9;
  border-left: 4px solid var(--mission-color);
}

.step-number {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  flex-shrink: 0;

  background: #10233b;
  color: #ffffff;

  font-family: monospace;
  font-weight: 700;
}

.physical-step p {
  margin: 6px 0 0;
  font-size: 13px;
}

/* VALIDAÇÃO */

.validation-panel {
  min-width: 0;
  padding: 32px;

  background: #10233b;
  color: #ffffff;

  border-top: 6px solid var(--mission-color);
  box-shadow: 5px 5px 0 #498dc1;
}

.validation-label {
  display: block;

  margin-bottom: 24px;

  color: #aab9ca;

  font-family: var(--font-code, monospace);
  font-size: 11px;
}

.validation-icon {
  color: var(--mission-color);
}

.completed-icon {
  color: #43d46b;
}

.validation-panel h2 {
  margin-block: 20px;

  font-family: var(--font-heading, sans-serif);
  font-size: 28px;
  line-height: 1;
}

.validation-panel p {
  color: #b6cbe2;
  font-size: 14px;
  line-height: 1.7;
}

.reward {
  margin-block: 24px;

  color: var(--mission-color);

  font-size: 36px;
  font-weight: 700;
}

.completed-reward {
  color: #43d46b;
}

.validation-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  width: 100%;
  min-height: 54px;
  padding: 14px;

  background: var(--mission-color);
  color: #10233b;

  border: 2px solid #10233b;
  box-shadow: 3px 3px 0 #ffffff;

  font-family: var(--font-code, monospace);
  font-size: 12px;
  font-weight: 700;

  text-decoration: none;
  text-align: center;

  cursor: pointer;
}

/* SCANNER FULLSCREEN */

.scanner-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;

  display: flex;
  flex-direction: column;

  background: #081727;
  color: #ffffff;

  overflow-y: auto;
  overscroll-behavior: contain;
}

.scanner-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  padding: 18px 24px;

  background: #10233b;

  border-bottom: 2px solid var(--mission-color);
}

.scanner-title {
  display: flex;
  align-items: center;
  gap: 10px;

  color: var(--mission-color);

  font-family: var(--font-code, monospace);
  font-size: 13px;
  font-weight: 700;
}

.scanner-close {
  display: grid;
  place-items: center;

  width: 42px;
  height: 42px;

  background: var(--mission-color);
  color: #10233b;

  border: none;

  cursor: pointer;
}

.scanner-content {
  width: 100%;
  max-width: 560px;

  margin-inline: auto;
  padding: 24px;

  box-sizing: border-box;
}

.scanner-content h2 {
  margin: 0 0 12px;

  color: var(--mission-color);

  font-family: var(--font-heading, sans-serif);
  font-size: 32px;
}

.scanner-content p {
  margin-bottom: 24px;

  color: #b6cbe2;

  font-size: 14px;
  line-height: 1.6;
}

.scanner-feedback {
  padding: 16px;
  margin-top: 16px;

  background: #542b37;
  color: #ffb1b1;

  border-left: 4px solid #ff7777;

  font-size: 14px;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
  .physical-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .validation-panel {
    grid-row: 1;
  }
}

@media (max-width: 600px) {
  .validation-panel {
    padding: 24px;
  }

  .physical-step {
    padding: 14px;
  }

  .scanner-header {
    padding: 14px;
  }

  .scanner-content {
    padding: 20px;
  }
}
</style>