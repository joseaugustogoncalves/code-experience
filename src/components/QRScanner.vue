<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Html5Qrcode } from 'html5-qrcode'
import { X } from 'lucide-vue-next'

const props = defineProps({
  expectedCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['success', 'close'])

const error = ref('')
const loading = ref(true)

let scanner = null
let finished = false
let disposed = false
let startTask = null

async function stopScanner() {
  if (!scanner) return

  try {
    if (scanner.isScanning) {
      await scanner.stop()
    }

    scanner.clear()
  } catch (err) {
    console.error(err)
  }
}

async function onScanSuccess(decodedText) {
  if (finished || disposed) return

  if (decodedText.trim() !== props.expectedCode) {
    error.value = 'QR Code inválido para esta atividade.'
    return
  }

  finished = true
  error.value = ''

  await stopScanner()

  if (!disposed) {
    emit('success')
  }
}

onMounted(async () => {
  try {
    scanner = new Html5Qrcode('qr-reader')

    startTask = scanner.start(
      { facingMode: 'environment' },
      {
        fps: 10,
        qrbox: { width: 220, height: 220 },
      },
      onScanSuccess,
      () => {}
    )

    await startTask

    if (disposed) {
      await stopScanner()
    }
  } catch (err) {
    if (!disposed) {
      error.value =
        'Não foi possível aceder à câmara. Verifica as permissões.'
    }
  } finally {
    loading.value = false
  }
})

async function closeScanner() {
  disposed = true

  try {
    await startTask
  } catch {
    // A câmara pode não ter sido iniciada.
  }

  await stopScanner()
  emit('close')
}

onBeforeUnmount(() => {
  disposed = true

  Promise.resolve(startTask)
    .catch(() => {})
    .then(stopScanner)
})
</script>

<template>
  <Teleport to="body">

    <div class="modal-overlay">

      <section
        class="scanner-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Leitor de QR Code"
      >

        <div class="modal-heading">
          <h2>Ler QR Code</h2>

          <button
            class="icon-button"
            aria-label="Fechar leitor"
            @click="closeScanner"
          >
            <X />
          </button>
        </div>

        <p>
          Aponta a câmara para o QR Code da atividade.
        </p>

        <p v-if="loading">
          A iniciar a câmara...
        </p>

        <div id="qr-reader"></div>

        <p v-if="error" class="error-message" role="alert">
          {{ error }}
        </p>

        <button
          class="secondary-button"
          @click="closeScanner"
        >
          Cancelar
        </button>

      </section>

    </div>

  </Teleport>
</template>