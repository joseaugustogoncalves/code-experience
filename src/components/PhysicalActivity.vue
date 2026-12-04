<script setup>
import { ref, computed } from 'vue'
import { Monitor, MapPin, QrCode, ArrowUpRight, CheckCircle, X, Terminal } from 'lucide-vue-next'
import MissionLayout from './MissionLayout.vue'
import QRScanner from './QRScanner.vue'
import { usePassport } from '../composables/usePassport'

const props = defineProps({
  missionId: { type: String, required: true },
  number: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  color: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  heading: { type: String, required: true },
  description: { type: String, required: true },
  details: { type: String, default: '' },
  location: { type: String, required: true },
  qrCode: { type: String, required: true },
  steps: { type: Array, required: true }
})

const { isCompleted, completeActivity } = usePassport()
const scannerOpen = ref(false)
const feedback = ref('')
const completed = computed(() => isCompleted(props.missionId))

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
  if (!scannerOpen.value || completed.value) return
  if (String(decodedText).trim() !== props.qrCode) {
    feedback.value = 'QR Code inválido para esta missão.'
    return
  }
  try {
    completeActivity(props.missionId)
    if (completed.value) closeScanner()
    else feedback.value = 'Não foi possível registar a missão.'
  } catch (error) {
    feedback.value = 'Não foi possível guardar a participação.'
    console.error(error)
  }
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
    <div class="physical-grid" :style="{ '--mission-color': color }">
      <section class="physical-information">
        <div class="physical-badge"><Monitor :size="18" /> ATIVIDADE PRESENCIAL</div>
        <div class="physical-label">// ABOUT_THE_MISSION</div>
        <h2 class="physical-title">{{ heading }}</h2>
        <p class="physical-description">{{ description }}</p>
        <p v-if="details" class="physical-description">{{ details }}</p>
        <div class="physical-notice">
          <Monitor :size="28" />
          <div>
            <strong>Esta atividade não é realizada no telemóvel.</strong>
            <p>A experiência decorre num computador disponibilizado no local.</p>
          </div>
        </div>
        <div class="physical-location">
          <div class="location-icon"><MapPin :size="28" /></div>
          <div>
            <div class="physical-label">// CHECKPOINT_LOCATION</div>
            <h3>Onde decorre?</h3>
            <p>{{ location }}</p>
          </div>
        </div>
        <section class="physical-instructions">
          <div class="physical-label">// HOW_TO_PARTICIPATE</div>
          <h2>Como participar?</h2>
          <ol class="physical-steps">
            <li v-for="(step, index) in steps" :key="index" class="physical-step">
              <span class="step-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="step-content">
                <h3>{{ step.title }}</h3>
                <p>{{ step.description }}</p>
              </div>
            </li>
          </ol>
        </section>
      </section>
      <aside class="validation-panel">
        <div class="validation-label"><Terminal :size="16" /> // VALIDATE_MISSION</div>
        <template v-if="!completed">
          <div class="validation-icon"><QrCode :size="56" /></div>
          <h2>Já participaste?</h2>
          <p>Depois de realizares a atividade no computador, lê o QR Code disponibilizado no local.</p>
          <p>A tua participação será registada no passaporte digital.</p>
          <div class="validation-reward"><span>MISSION REWARD</span><strong>+200 XP</strong></div>
          <button v-if="!scannerOpen" type="button" class="validation-button" @click="openScanner">
            <QrCode :size="22" /> <span>LER QR CODE</span> <ArrowUpRight :size="20" />
          </button>
          <div v-if="scannerOpen" class="physical-scanner">
            <div class="scanner-toolbar">
              <span>SCANNER_ACTIVE</span>
              <button type="button" aria-label="Fechar leitor QR Code" @click="closeScanner"><X :size="20" /></button>
            </div>
            <QRScanner @scan="handleScan" />
            <p class="scanner-help">Aponta a câmara para o QR Code da atividade.</p>
            <p v-if="feedback" class="scanner-feedback" role="alert">{{ feedback }}</p>
          </div>
        </template>
        <div v-else class="validation-completed" role="status">
          <CheckCircle :size="64" />
          <span>MISSION COMPLETED</span>
          <h2>Missão concluída!</h2>
          <strong>+200 XP</strong>
          <p>A tua participação foi registada no passaporte digital.</p>
          <RouterLink to="/" class="validation-button">VOLTAR AO PASSAPORTE <ArrowUpRight :size="20" /></RouterLink>
        </div>
      </aside>
    </div>
  </MissionLayout>
</template>

<style scoped>
.physical-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 28px;
  width: 100%;
  min-width: 0;
  color: #10233b;
}
.physical-grid, .physical-grid * { box-sizing: border-box; }
.physical-information { min-width: 0; }
.physical-badge {
  display: inline-flex; align-items: center; gap: 10px;
  margin-bottom: 28px; padding: 10px 14px;
  background: var(--mission-color); border: 2px solid #10233b;
  box-shadow: 3px 3px 0 #10233b;
  font: 700 11px var(--font-code, monospace);
}
.physical-label, .validation-label {
  display: flex; align-items: center; gap: 8px;
  margin-bottom: 16px; color: #1e4b82;
  font: 700 11px var(--font-code, monospace);
  overflow-wrap: anywhere;
}
.physical-title {
  margin: 0 0 20px; font-family: var(--font-gaming, sans-serif);
  font-size: clamp(30px, 5vw, 52px); line-height: 1;
  letter-spacing: -1px; text-transform: uppercase; overflow-wrap: anywhere;
}
.physical-description { margin: 0 0 18px; color: #64748b; font-size: 16px; line-height: 1.7; }
.physical-notice, .physical-location, .physical-step { display: flex; align-items: flex-start; gap: 14px; padding: 16px; }
.physical-notice { margin-block: 28px; background: #f1f5f9; border-left: 5px solid var(--mission-color); }
.physical-notice svg { flex-shrink: 0; color: #1e4b82; }
.physical-notice strong { display: block; margin-bottom: 8px; }
.physical-notice p, .physical-step p, .physical-location p { margin: 0; color: #64748b; font-size: 14px; line-height: 1.6; }
.physical-location { align-items: center; margin-block: 28px; border: 2px solid #10233b; box-shadow: 4px 4px 0 #10233b; }
.location-icon { display: grid; place-items: center; width: 52px; height: 52px; flex-shrink: 0; background: var(--mission-color); border: 2px solid #10233b; }
.physical-location .physical-label { margin-bottom: 8px; }
.physical-location h3 { margin: 0 0 6px; font-size: 24px; }
.physical-location > div:last-child { min-width: 0; overflow-wrap: anywhere; }
.physical-instructions { margin-top: 36px; }
.physical-instructions h2 { margin: 0 0 20px; font: 700 30px var(--font-gaming, sans-serif); text-transform: uppercase; }
.physical-steps { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
.physical-step { background: #f1f5f9; border-left: 4px solid var(--mission-color); }
.step-number { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; background: #10233b; color: var(--mission-color); font: 700 13px var(--font-code, monospace); }
.step-content { min-width: 0; }
.step-content h3 { margin: 0 0 6px; font-size: 16px; }
.validation-panel { min-width: 0; width: 100%; padding: 22px; background: #10233b; color: white; border-top: 6px solid var(--mission-color); box-shadow: 4px 4px 0 var(--mission-color); }
.validation-label { color: var(--mission-color); margin-bottom: 24px; }
.validation-icon { display: grid; place-items: center; width: 96px; height: 96px; margin-bottom: 24px; color: var(--mission-color); background: #192f49; border: 1px solid #526781; }
.validation-panel h2 { margin: 0 0 18px; font-family: var(--font-gaming, sans-serif); font-size: clamp(28px, 4vw, 38px); line-height: 1; text-transform: uppercase; overflow-wrap: anywhere; }
.validation-panel p { margin: 0 0 16px; color: #b6cbe2; font-size: 15px; line-height: 1.6; }
.validation-reward { display: flex; flex-direction: column; gap: 8px; margin-block: 24px; padding-block: 18px; border-block: 1px solid #526781; }
.validation-reward span { color: #9fb4ce; font: 11px var(--font-code, monospace); }
.validation-reward strong, .validation-completed > strong { color: var(--mission-color); font: 700 48px var(--font-gaming, sans-serif); }
.validation-button { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; padding: 16px 12px; background: var(--mission-color); color: #10233b; border: 2px solid #10233b; box-shadow: 4px 4px 0 white; font: 700 12px var(--font-code, monospace); text-decoration: none; text-align: center; cursor: pointer; }
.validation-button svg { flex-shrink: 0; }
.validation-button:hover { transform: translate(-2px, -2px); }
.physical-scanner { width: 100%; min-width: 0; margin-top: 20px; }
.scanner-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px; background: #0c1c30; border: 1px solid #526781; color: var(--mission-color); font: 10px var(--font-code, monospace); }
.scanner-toolbar button { display: grid; place-items: center; width: 36px; height: 36px; background: transparent; color: white; border: 1px solid #526781; cursor: pointer; }
.physical-scanner :deep(video) { display: block; max-width: 100%; width: 100%; }
.validation-panel .scanner-help { margin-top: 14px; text-align: center; font-size: 13px; }
.validation-panel .scanner-feedback { padding: 12px; color: #ff9a9a; border: 1px solid currentColor; font-size: 13px; }
.validation-completed { display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; }
.validation-completed > svg, .validation-completed > span, .validation-completed > strong { color: #43d46b; }
.validation-completed > span { font: 12px var(--font-code, monospace); }
.validation-completed h2 { margin: 0; }
@media (min-width: 1000px) {
  .physical-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 40px; }
  .validation-panel { padding: 32px; }
  .physical-notice, .physical-location, .physical-step { padding: 22px; }
}
@media (prefers-reduced-motion: reduce) { .validation-button:hover { transform: none; } }
</style>
