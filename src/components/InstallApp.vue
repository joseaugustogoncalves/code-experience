<script setup>
import { ref, shallowRef, onMounted, onBeforeUnmount } from 'vue'
import { Smartphone, Share, PlusSquare, X, CheckCircle, Download } from 'lucide-vue-next'

const installPrompt = shallowRef(null)
const isInstalled = ref(false)
const isIOS = ref(false)
const showInstructions = ref(false)
let displayMode

function detectPlatform() {
  isIOS.value = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  isInstalled.value = window.matchMedia('(display-mode: standalone)').matches ||
    navigator.standalone === true
}

function handleBeforeInstallPrompt(event) {
  event.preventDefault()
  installPrompt.value = event
}

function handleAppInstalled() {
  isInstalled.value = true
  installPrompt.value = null
  showInstructions.value = false
}

function closeInstructions() {
  showInstructions.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape') closeInstructions()
}

async function installApp() {
  if (isInstalled.value) return
  const prompt = installPrompt.value
  if (!prompt) {
    showInstructions.value = true
    return
  }
  installPrompt.value = null
  try {
    await prompt.prompt()
    await prompt.userChoice
  } catch {
    showInstructions.value = true
  }
}

onMounted(() => {
  detectPlatform()
  displayMode = window.matchMedia('(display-mode: standalone)')
  displayMode.addEventListener?.('change', detectPlatform)
  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.addEventListener('appinstalled', handleAppInstalled)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  displayMode?.removeEventListener?.('change', detectPlatform)
  window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.removeEventListener('appinstalled', handleAppInstalled)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section v-if="!isInstalled" class="install-panel">
    <div class="install-header">
      <div class="install-icon"><Smartphone :size="36" /></div>
      <div>
        <span class="install-label">QUICK_ACCESS_</span>
        <h2>LEVA O CODE CONTIGO.</h2>
      </div>
    </div>
    <p>Gostas de ter tudo à mão? Adiciona o Code Experience ao ecrã principal do teu telemóvel. É completamente opcional.</p>
    <button type="button" class="install-button" @click="installApp">
      <Smartphone :size="22" /> ADICIONAR AO ECRÃ PRINCIPAL
    </button>
    <div class="install-footer">100% OPCIONAL. NÃO DÁ XP NEM MELHORA A MÉDIA.</div>
  </section>

  <Teleport to="body">
    <div v-if="showInstructions" class="install-overlay" @click.self="closeInstructions">
      <section class="install-modal" role="dialog" aria-modal="true" aria-labelledby="quick-access-title">
        <button type="button" class="close-button" aria-label="Fechar" @click="closeInstructions"><X :size="25" /></button>
        <div class="modal-icon"><Smartphone :size="44" /></div>
        <h2 id="quick-access-title">CODE EXPERIENCE, SEMPRE À MÃO_</h2>
        <template v-if="isIOS">
          <p>Abre esta página no Safari e segue estes passos:</p>
          <div class="install-step"><Share :size="28" /><div><strong>01 — Partilhar</strong><p>Carrega no botão Partilhar do Safari.</p></div></div>
          <div class="install-step"><PlusSquare :size="28" /><div><strong>02 — Ecrã principal</strong><p>Seleciona Adicionar ao ecrã principal. Se disponível, ativa Abrir como app web.</p></div></div>
          <div class="install-step"><CheckCircle :size="28" /><div><strong>03 — Adicionar</strong><p>Confirma em Adicionar.</p></div></div>
        </template>
        <template v-else>
          <p>Abre esta página no Chrome ou Edge.</p>
          <div class="install-step"><span class="step-number">01</span><div><strong>Abre o menu do navegador</strong><p>Carrega nos três pontos.</p></div></div>
          <div class="install-step"><Download :size="28" /><div><strong>Adiciona ao ecrã principal</strong><p>Seleciona a opção de adicionar a aplicação, se estiver disponível, e confirma.</p></div></div>
        </template>
        <p>Podes continuar a realizar todas as missões diretamente no navegador, sem adicionar o ícone.</p>
        <button type="button" class="install-button" @click="closeInstructions">ENTENDIDO_</button>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.install-panel, .install-panel *, .install-overlay, .install-overlay * { box-sizing: border-box; }
.install-panel { background: #10233b; color: white; padding: 28px; margin: 32px 0; border: 2px solid #10233b; box-shadow: 6px 6px 0 #498dc1; }
.install-header { display: flex; align-items: center; gap: 20px; }
.install-icon, .modal-icon { display: flex; align-items: center; justify-content: center; width: 64px; height: 64px; flex-shrink: 0; background: #f4ed32; color: #10233b; }
.install-label { color: #43d46b; font-family: var(--font-code, monospace); font-size: 11px; font-weight: 700; letter-spacing: 1px; }
.install-panel h2, .install-modal h2 { margin: 8px 0; font-family: var(--font-gaming, sans-serif); font-size: clamp(24px, 4vw, 36px); line-height: 1.1; overflow-wrap: anywhere; }
.install-panel p, .install-modal p { font-size: 15px; line-height: 1.7; }
.install-panel p { color: #d3deeb; margin: 20px 0; }
.install-button { display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%; min-height: 56px; padding: 16px; background: #f4ed32; color: #10233b; border: 2px solid #10233b; box-shadow: 4px 4px 0 #498dc1; font-family: var(--font-code, monospace); font-weight: 700; font-size: 14px; cursor: pointer; }
.install-button svg { flex-shrink: 0; }
.install-button:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 #498dc1; }
.install-footer { margin-top: 20px; color: #aab9ca; font-family: var(--font-code, monospace); font-size: 10px; letter-spacing: 1px; line-height: 1.6; }
.install-overlay { position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(8, 23, 39, .9); }
.install-modal { position: relative; width: 100%; max-width: 480px; max-height: 90vh; max-height: 90dvh; overflow-y: auto; padding: 32px; background: white; color: #10233b; border: 3px solid #10233b; box-shadow: 6px 6px 0 #f4ed32; }
.close-button { position: absolute; top: 14px; right: 14px; display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; background: #10233b; color: white; border: none; cursor: pointer; }
.modal-icon { margin-bottom: 24px; }
.install-step { display: flex; align-items: center; gap: 16px; padding: 16px; margin: 12px 0; background: #f1f5f9; border-left: 4px solid #498dc1; }
.install-step svg { flex-shrink: 0; }
.install-step strong { font-size: 14px; }
.install-step p { margin: 5px 0 0; font-size: 13px; }
.step-number { font-family: monospace; font-size: 24px; font-weight: 700; }
.install-modal .install-button { margin-top: 24px; }
button:focus-visible { outline: 3px solid #498dc1; outline-offset: 3px; }
@media (max-width: 600px) {
  .install-panel { padding: 20px; }
  .install-header { gap: 14px; }
  .install-icon { width: 56px; height: 56px; }
  .install-modal { padding: 24px; }
  .install-button { font-size: 12px; }
}
</style>
