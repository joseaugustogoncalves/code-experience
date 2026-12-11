<script setup>
import { ref, computed, watch, onBeforeUnmount, nextTick } from 'vue'
import {
  Monitor,
  MapPin,
  QrCode,
  ArrowUpRight,
  CheckCircle,
  X,
  Info,
  Terminal
} from 'lucide-vue-next'
import MissionLayout from './MissionLayout.vue'
import QRScanner from './QRScanner.vue'
import { usePassport } from '../composables/usePassport'
const props = defineProps({
  missionId: {
    type: String,
    required: true
  },
  number: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  },
  icon: {
    type: [Object, Function],
    required: true
  },
  heading: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  details: {
    type: String,
    default: ''
  },
  location: {
    type: String,
    required: true
  },
  qrCode: {
    type: String,
    required: true
  },
  steps: {
    type: Array,
    required: true
  }
})
const {
  isCompleted,
  completeActivity
} = usePassport()
const scannerOpen = ref(false)
const feedback = ref('')
let previousOverflow = ''
let previousFocus = null
watch(scannerOpen, async (open) => {
  if (open) {
    previousOverflow = document.body.style.overflow
    previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    await nextTick()
    if (scannerOpen.value) document.querySelector('.scanner-overlay button')?.focus()
  } else {
    document.body.style.overflow = previousOverflow
    await nextTick()
    if (previousFocus?.isConnected) previousFocus.focus()
  }
}, { flush: 'sync' })
onBeforeUnmount(() => {
  if (scannerOpen.value) document.body.style.overflow = previousOverflow
})
const completed = computed(() => {
  return isCompleted(props.missionId)
})
function openScanner() {
  if (completed.value) return
  feedback.value = ''
  scannerOpen.value = true
}
function closeScanner() {
  scannerOpen.value = false
  feedback.value = ''
}
function handleScan(decodedText) {
  if (!scannerOpen.value || completed.value) {
    return
  }
  if (String(decodedText).trim() !== props.qrCode) {
    feedback.value =
      'QR Code inválido. Lê o código correspondente a esta atividade.'
    return
  }
  completeActivity(props.missionId)
  scannerOpen.value = false
  feedback.value = ''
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
      <!-- INFORMAÇÕES DA ATIVIDADE -->
      <section class="physical-information">
        <div class="physical-badge">
          <Monitor :size="18" />
          ATIVIDADE PRESENCIAL
        </div>
        <div class="physical-label">
          <Info :size="16" />
          // ABOUT_THE_MISSION
        </div>
        <h2 class="physical-title">
          {{ heading }}
        </h2>
        <p class="physical-description">
          {{ description }}
        </p>
        <p
          v-if="details"
          class="physical-description"
        >
          {{ details }}
        </p>
        <!-- AVISO -->
        <div class="physical-notice">
          <Monitor :size="28" />
          <div>
            <strong>
              Esta atividade não é realizada no telemóvel.
            </strong>
            <p>
              A experiência decorre num computador
              disponibilizado no espaço da atividade.
            </p>
          </div>
        </div>
        <!-- LOCALIZAÇÃO -->
        <div class="physical-location">
          <div class="location-icon">
            <MapPin :size="32" />
          </div>
          <div>
            <span class="physical-label">
              // FIND_THE_CHECKPOINT
            </span>
            <h3>Onde decorre?</h3>
            <p>{{ location }}</p>
          </div>
        </div>
        <!-- PASSOS -->
        <div class="physical-instructions">
          <div class="physical-label">
            // HOW_TO_PLAY
          </div>
          <h2>Como participar?</h2>
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="physical-step"
          >
            <span class="step-number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <div class="step-content">
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </div>
        </div>
      </section>
      <!-- VALIDAÇÃO DA PARTICIPAÇÃO -->
      <aside class="validation-panel">
        <div class="validation-label">
          <Terminal :size="16" />
          // VALIDATE_MISSION
        </div>
        <!-- ATIVIDADE POR CONCLUIR -->
        <template v-if="!completed">
          <div class="validation-icon">
            <QrCode :size="64" />
          </div>
          <h2>Já participaste?</h2>
          <p>
            Depois de realizares a atividade
            no computador, lê o QR Code
            disponibilizado no local.
          </p>
          <p>
            A tua participação será registada
            no passaporte digital.
          </p>
          <div class="validation-reward">
            <span>MISSION REWARD</span>
            <strong>+200 XP</strong>
          </div>
          <button
            v-if="!scannerOpen"
            class="validation-button"
            type="button"
            @click="openScanner"
          >
            <QrCode :size="22" />
            <span>LER QR CODE</span>
            <ArrowUpRight :size="22" />
          </button>
        </template>
        <!-- ATIVIDADE CONCLUÍDA -->
        <div
          v-else
          class="validation-completed"
          role="status"
        >
          <CheckCircle :size="72" />
          <span>MISSION COMPLETED</span>
          <h2>Missão concluída!</h2>
          <strong>+200 XP</strong>
          <p>
            A tua participação foi registada
            no passaporte digital.
          </p>
          <RouterLink
            to="/"
            class="validation-button"
          >
            VOLTAR AO PASSAPORTE
            <ArrowUpRight :size="20" />
          </RouterLink>
        </div>
      </aside>
    </div>
    <Teleport to="body">
      <section
        v-if="scannerOpen"
        class="scanner-overlay"
        :style="{ '--mission-color': color }"
        role="dialog"
        aria-modal="true"
        aria-label="Leitor de QR Code"
        @keydown.esc="closeScanner"
      >
        <header class="scanner-toolbar">
          <span><QrCode :size="22" /> SCANNER_ACTIVE_</span>
          <button type="button" aria-label="Fechar leitor" @click="closeScanner">
            <X :size="26" />
          </button>
        </header>
        <div class="scanner-content">
          <h2>LER QR CODE_</h2>
          <div class="physical-scanner">
            <QRScanner @scan="handleScan" />
          </div>
          <p class="scanner-help">Aponta a câmara para o QR Code disponibilizado no local.</p>
          <div v-if="feedback" class="scanner-feedback" role="alert">
            {{ feedback }}
          </div>
        </div>
      </section>
    </Teleport>
  </MissionLayout>
</template>
<style scoped>
/* ============================
   GRID — MOBILE FIRST
============================ */
.physical-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 28px;
  width: 100%;
  min-width: 0;
}
.physical-information {
  min-width: 0;
}
/* ============================
   ACTIVITY BADGE
============================ */
.physical-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
  padding: 10px 14px;
  background: var(--mission-color);
  color: #10233b;
  border: 2px solid #10233b;
  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
  box-shadow: 3px 3px 0 #10233b;
}
/* ============================
   INFORMATION
============================ */
.physical-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #1e4b82;
  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
}
.physical-title {
  margin-bottom: 24px;
  font-family: var(--font-gaming);
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1;
  letter-spacing: -1.5px;
  text-transform: uppercase;
}
.physical-description {
  margin-bottom: 18px;
  color: #64748b;
  font-size: 16px;
  line-height: 1.8;
}
/* ============================
   PHYSICAL ACTIVITY NOTICE
============================ */
.physical-notice {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-block: 28px;
  padding: 20px;
  background: #f1f5f9;
  border-left: 5px solid var(--mission-color);
}
.physical-notice svg {
  flex-shrink: 0;
  color: #1e4b82;
}
.physical-notice strong {
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
}
.physical-notice p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}
/* ============================
   LOCATION
============================ */
.physical-location {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-block: 32px;
  padding: 24px;
  border: 2px solid #10233b;
  box-shadow: 4px 4px 0 #10233b;
}
.location-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  background: var(--mission-color);
  border: 2px solid #10233b;
}
.physical-location .physical-label {
  margin-bottom: 8px;
}
.physical-location h3 {
  margin-bottom: 6px;
  font-family: var(--font-gaming);
  font-size: 26px;
}
.physical-location p {
  color: #64748b;
  font-size: 15px;
}
/* ============================
   INSTRUCTIONS
============================ */
.physical-instructions {
  margin-top: 40px;
}
.physical-instructions h2 {
  margin-bottom: 24px;
  font-family: var(--font-gaming);
  font-size: 32px;
  text-transform: uppercase;
}
.physical-step {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 14px;
  padding: 20px;
  background: #f1f5f9;
  border-left: 4px solid var(--mission-color);
}
.step-number {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  background: #10233b;
  color: var(--mission-color);
  font-family: var(--font-code);
  font-size: 16px;
  font-weight: 700;
}
.step-content {
  min-width: 0;
}
.step-content h3 {
  margin-bottom: 6px;
  font-size: 17px;
}
.step-content p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}
/* ============================
   VALIDATION PANEL
============================ */
.validation-panel {
  order: -1;
  box-sizing: border-box;
  position: relative;
  min-width: 0;
  width: 100%;
  padding: 32px;
  background: #10233b;
  color: #ffffff;
  border-top: 6px solid var(--mission-color);
  box-shadow: 5px 5px 0 var(--mission-color);
}
.validation-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 28px;
  color: var(--mission-color);
  font-family: var(--font-code);
  font-size: 11px;
}
.validation-icon {
  display: grid;
  place-items: center;
  width: 110px;
  height: 110px;
  margin-bottom: 28px;
  color: var(--mission-color);
  border: 1px solid #526781;
  background: #192f49;
}
.validation-panel h2 {
  margin-bottom: 20px;
  font-family: var(--font-gaming);
  font-size: 38px;
  line-height: 1;
  text-transform: uppercase;
}
.validation-panel p {
  margin-bottom: 16px;
  color: #b6cbe2;
  font-size: 15px;
  line-height: 1.7;
}
/* ============================
   XP REWARD
============================ */
.validation-reward {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-block: 28px;
  padding-block: 20px;
  border-block: 1px solid #526781;
}
.validation-reward span {
  color: #9fb4ce;
  font-family: var(--font-code);
  font-size: 10px;
  letter-spacing: 1px;
}
.validation-reward strong {
  color: var(--mission-color);
  font-family: var(--font-gaming);
  font-size: 48px;
  line-height: 1;
}
/* ============================
   QR BUTTON
============================ */
.validation-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 18px 14px;
  background: var(--mission-color);
  color: #10233b;
  border: 2px solid #10233b;
  font-family: var(--font-code);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  box-sizing: border-box;
  box-shadow: 4px 4px 0 #ffffff;
  transition:
    transform .2s ease,
    box-shadow .2s ease;
}
.validation-button svg {
  flex-shrink: 0;
}
.validation-button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #ffffff;
}
.validation-button:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 #ffffff;
}
/* ============================
   QR SCANNER
============================ */
.scanner-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  background: #081426;
  color: #fff;
  overflow-y: auto;
  overscroll-behavior: contain;
  box-sizing: border-box;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.scanner-toolbar {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(16px + env(safe-area-inset-top, 0px)) 20px 16px;
  background: #10233b;
  color: var(--mission-color);
  border-bottom: 3px solid var(--mission-color);
  font-family: var(--font-code, monospace);
  font-weight: 700;
  font-size: 13px;
}
.scanner-toolbar span {
  display: flex;
  align-items: center;
  gap: 10px;
}
.scanner-toolbar button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  background: transparent;
  color: #fff;
  border: 1px solid #526781;
  cursor: pointer;
}
.scanner-content {
  width: 100%;
  max-width: 500px;
  margin: auto;
  padding: 24px 20px;
  box-sizing: border-box;
  text-align: center;
}
.scanner-content h2 {
  margin-bottom: 20px;
  color: var(--mission-color);
  font-family: var(--font-gaming, sans-serif);
  font-size: clamp(24px, 6vw, 36px);
}
.physical-scanner {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border: 2px solid var(--mission-color);
  box-sizing: border-box;
}
.physical-scanner :deep(video) {
  display: block;
  width: 100%;
  max-width: 100%;
}
.scanner-help {
  margin: 18px 0;
  color: #b6cbe2;
  line-height: 1.6;
}
.scanner-feedback {
  padding: 14px;
  color: #ff9a9a;
  border: 1px solid #ff9a9a;
  font-size: 14px;
}
/* ============================
   COMPLETED
============================ */
.validation-completed {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  text-align: center;
}
.validation-completed > svg {
  color: #43d46b;
}
.validation-completed > span {
  color: #43d46b;
  font-family: var(--font-code);
  font-size: 12px;
}
.validation-completed h2 {
  margin: 0;
}
.validation-completed > strong {
  color: #43d46b;
  font-family: var(--font-gaming);
  font-size: 52px;
}
/* ============================
   MOBILE
============================ */
@media (max-width: 600px) {
  .physical-grid {
    gap: 24px;
  }
  .physical-badge {
    font-size: 10px;
  }
  .physical-title {
    font-size: 34px;
  }
  .physical-description {
    font-size: 15px;
  }
  .physical-notice {
    padding: 16px;
    gap: 12px;
  }
  .physical-location {
    padding: 16px;
    gap: 12px;
  }
  .location-icon {
    width: 48px;
    height: 48px;
  }
  .physical-location h3 {
    font-size: 22px;
  }
  .physical-step {
    padding: 14px;
    gap: 12px;
  }
  .step-number {
    width: 34px;
    height: 34px;
    font-size: 12px;
  }
  .validation-panel {
    padding: 24px;
  }
  .validation-panel h2 {
    font-size: 32px;
  }
  .validation-button {
    font-size: 12px;
  }
}
/* ============================
   DESKTOP
============================ */
@media (min-width: 1000px) {
  .validation-panel {
    order: 0;
  }
  .physical-grid {
    grid-template-columns:
      minmax(0, 1.5fr)
      minmax(0, 1fr);
    gap: 40px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .validation-button {
    transition: none;
  }
}
</style>
