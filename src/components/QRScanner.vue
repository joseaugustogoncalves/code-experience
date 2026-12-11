<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, AlertTriangle } from 'lucide-vue-next'

const emit = defineEmits(['scan'])

const readerId = 'mission-qr-reader'

const loading = ref(true)
const error = ref('')

let scanner = null
let startPromise = null
let disposed = false

async function startScanner() {
  loading.value = true
  error.value = ''

  try {
    scanner = new Html5Qrcode(readerId)

    startPromise = scanner.start(
      {
        facingMode: 'environment'
      },
      {
        fps: 10,

        qrbox: (width, height) => {
          const size = Math.floor(
            Math.min(width, height) * 0.75
          )

          return {
            width: size,
            height: size
          }
        }
      },

      (decodedText) => {
        if (!disposed) {
          emit('scan', decodedText)
        }
      },

      () => {
        // Aguarda pela deteção de um QR Code.
      }
    )

    await startPromise

  } catch (e) {

    if (!disposed) {
      console.error(e)

      error.value =
        'Não foi possível iniciar a câmara. Verifica as permissões.'
    }

  } finally {
    if (!disposed) {
      loading.value = false
    }
  }
}

async function stopScanner() {
  disposed = true

  try {
    await startPromise
  } catch {
    // A inicialização da câmara pode ter falhado.
  }

  if (!scanner) return

  try {
    if (scanner.isScanning) {
      await scanner.stop()
    }

    scanner.clear()

  } catch (e) {
    console.error('Erro ao fechar a câmara:', e)
  } finally {
    scanner = null
  }
}

onMounted(startScanner)

onBeforeUnmount(stopScanner)
</script>

<template>

  <div class="qr-scanner">

    <!-- CARREGAMENTO -->

    <div
      v-if="loading"
      class="scanner-loading"
    >
      <Camera :size="32" />

      <span>A INICIAR CÂMARA_</span>

      <div class="loading-bar"></div>
    </div>

    <!-- CÂMARA -->

    <div
      :id="readerId"
      class="qr-reader"
    ></div>

    <!-- ERRO -->

    <div
      v-if="error"
      class="qr-error"
      role="alert"
    >
      <AlertTriangle :size="26" />

      <p>{{ error }}</p>
    </div>

    <!-- ESTADO -->

    <div
      v-if="!loading && !error"
      class="scanner-status"
    >
      <span class="status-dot"></span>

      SCANNER ONLINE
    </div>

  </div>

</template>

<style scoped>

.qr-scanner {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  background: #081426;
  color: #ffffff;
}

/* ==========================
   CAMERA
========================== */

.qr-reader {
  position: relative;
  width: 100%;
  overflow: hidden;
  border: 2px solid var(--mission-color, #43d46b);
  background: #0c1c30;
}

.qr-reader :deep(video) {
  display: block;
  width: 100% !important;
  max-width: 100%;
  object-fit: cover;
}

.qr-reader :deep(canvas) {
  max-width: 100%;
}

/* ==========================
   LOADING
========================== */

.scanner-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  min-height: 180px;
  padding: 24px;

  color: var(--mission-color, #43d46b);

  font-family: var(--font-code, monospace);
  font-size: 12px;
  font-weight: 700;
}

.loading-bar {
  position: relative;
  width: 160px;
  height: 4px;

  background: #263b55;
  overflow: hidden;
}

.loading-bar::after {
  content: '';

  position: absolute;
  top: 0;
  left: 0;

  width: 40%;
  height: 100%;

  background: var(--mission-color, #43d46b);

  animation: loading 1s linear infinite;
}

@keyframes loading {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(250%);
  }
}

/* ==========================
   ERROR
========================== */

.qr-error {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-top: 16px;
  padding: 16px;

  color: #ff9a9a;
  background: #301b26;

  border: 1px solid #ff9a9a;

  font-size: 14px;
  line-height: 1.5;
}

.qr-error svg {
  flex-shrink: 0;
}

.qr-error p {
  margin: 0;
}

/* ==========================
   SCANNER STATUS
========================== */

.scanner-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 16px;

  color: #43d46b;

  font-family: var(--font-code, monospace);
  font-size: 11px;
  letter-spacing: 1px;
}

.status-dot {
  width: 9px;
  height: 9px;

  border-radius: 50%;
  background: #43d46b;

  box-shadow: 0 0 10px #43d46b;

  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: 0.3;
  }
}

/* ==========================
   MOBILE
========================== */

@media (max-width: 600px) {
  .scanner-loading {
    min-height: 140px;
  }

  .qr-error {
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-dot,
  .loading-bar::after {
    animation: none;
  }
}

</style>