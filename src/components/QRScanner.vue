<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount,
} from 'vue'

import { Html5Qrcode } from 'html5-qrcode'

import {
  Camera,
  AlertTriangle,
} from 'lucide-vue-next'

const emit = defineEmits(['scan'])

const readerId = 'mission-qr-reader'

const loading = ref(true)
const error = ref('')

let scanner = null
let startPromise = null
let disposed = false

let lastCode = ''
let lastScanTime = 0

/* ========================================
   LEITURA DO QR CODE
======================================== */

function handleDecodedText(decodedText) {
  if (disposed) {
    return
  }

  const code = String(decodedText).trim()
  const now = Date.now()

  // Evita leituras repetidas em poucos segundos.
  if (
    code === lastCode &&
    now - lastScanTime < 1500
  ) {
    return
  }

  lastCode = code
  lastScanTime = now

  emit('scan', code)
}

/* ========================================
   INICIAR CÂMARA
======================================== */

async function startScanner() {
  loading.value = true
  error.value = ''

  try {
    scanner = new Html5Qrcode(readerId)

    startPromise = scanner.start(
      {
        facingMode: 'environment',
      },
      {
        fps: 10,

        qrbox: (width, height) => {
          const size = Math.floor(
            Math.min(width, height) * 0.75
          )

          return {
            width: size,
            height: size,
          }
        },
      },
      handleDecodedText,
      () => {
        // Aguarda até encontrar um QR Code.
      }
    )

    await startPromise

  } catch (exception) {
    if (!disposed) {
      console.error('Erro na câmara:', exception)

      error.value =
        'Não foi possível aceder à câmara. Verifica as permissões do navegador.'
    }

  } finally {
    if (!disposed) {
      loading.value = false
    }
  }
}

/* ========================================
   PARAR CÂMARA
======================================== */

async function stopScanner() {
  disposed = true

  try {
    if (startPromise) {
      await startPromise.catch(() => {})
    }

    if (scanner?.isScanning) {
      await scanner.stop()
    }

    if (scanner) {
      scanner.clear()
    }

  } catch (exception) {
    console.warn(
      'Erro ao libertar a câmara:',
      exception
    )

  } finally {
    scanner = null
    startPromise = null
  }
}

onMounted(startScanner)

onBeforeUnmount(() => {
  stopScanner()
})
</script>

<template>
  <div class="qr-scanner">

    <div v-if="loading" class="scanner-loading">
      <Camera :size="32" />
      A iniciar a câmara...
    </div>

    <div
      :id="readerId"
      class="qr-reader"
    ></div>

    <div v-if="error" class="scanner-error">
      <AlertTriangle :size="24" />

      <span>{{ error }}</span>
    </div>

    <div
      v-if="!loading && !error"
      class="scanner-status"
    >
      <span class="online-dot"></span>
      CAMERA_ONLINE // SCANNING
    </div>

  </div>
</template>

<style scoped>
.qr-scanner {
  width: 100%;
  min-width: 0;

  background: #081727;
  color: #ffffff;
}

.qr-reader {
  width: 100%;
  overflow: hidden;
}

.qr-reader :deep(video) {
  display: block;

  width: 100% !important;
  max-height: 55dvh;

  object-fit: contain;
}

.scanner-loading,
.scanner-error {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 24px;

  font-size: 14px;
  line-height: 1.5;
}

.scanner-error {
  color: #ffb1b1;
  background: #542b37;
}

.scanner-error svg {
  flex-shrink: 0;
}

.scanner-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 16px;

  color: #43d46b;

  font-family: var(--font-code, monospace);
  font-size: 11px;
}

.online-dot {
  width: 8px;
  height: 8px;

  background: #43d46b;
  border-radius: 50%;

  box-shadow: 0 0 10px #43d46b;
}
</style>