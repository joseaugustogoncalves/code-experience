
<script setup>
import { ref } from 'vue'

import {
  ScanFace,
  Camera,
  ArrowUpRight,
  ScanLine,
  Smartphone
} from 'lucide-vue-next'

import MissionLayout from '../components/MissionLayout.vue'

const started = ref(false)

function startAR() {
  started.value = true
}
</script>

<template>

  <MissionLayout
    mission-id="ar"
    number="02"
    title="REALITY UNLOCKED"
    subtitle="PATRONO AR"
    color="#43d46b"
    :icon="ScanFace"
  >

    <div class="mission-grid">

      <!-- INFORMAÇÕES -->

      <section class="mission-panel">

        <div class="mission-panel-label">
          <Smartphone :size="16" />
          // YOUR_OBJECTIVE
        </div>

        <h2>A realidade não tem limites.</h2>

        <p>
          Descobre José Afonso, patrono da nossa
          escola, através de uma experiência
          de realidade aumentada.
        </p>

        <p>
          Utiliza a câmara do teu telemóvel
          para explorar conteúdos digitais
          sobrepostos ao mundo real.
        </p>

        <ol class="mission-steps">

          <li class="mission-step">

            <span class="mission-step-number">
              01
            </span>

            <div>
              <strong>Ativa a câmara</strong>

              <p>
                Autoriza o acesso à câmara
                do teu dispositivo.
              </p>
            </div>

          </li>

          <li class="mission-step">

            <span class="mission-step-number">
              02
            </span>

            <div>
              <strong>Localiza o marcador</strong>

              <p>
                Aponta a câmara para o marcador
                de realidade aumentada.
              </p>
            </div>

          </li>

          <li class="mission-step">

            <span class="mission-step-number">
              03
            </span>

            <div>
              <strong>Descobre o Patrono</strong>

              <p>
                Explora os conteúdos digitais
                e conquista 200 XP.
              </p>
            </div>

          </li>

        </ol>

      </section>

      <!-- AR INTERFACE -->

      <section class="mission-panel mission-panel-dark">

        <div class="mission-panel-label">
          <ScanLine :size="16" />
          // AR_INTERFACE
        </div>

        <h2>Enter a new reality.</h2>

        <div class="mission-placeholder">

          <ScanFace :size="72" />

          <p>
            {{
              started
                ? 'AR_MODULE_PENDING'
                : 'AR_MODULE_STANDBY'
            }}
          </p>

        </div>

        <button
          type="button"
          class="mission-action"
          :disabled="started"
          @click="startAR"
        >

          <Camera :size="20" />

          INICIAR AR

          <ArrowUpRight :size="22" />

        </button>

        <p
          v-if="started"
          class="mission-feedback"
          role="status"
        >
          O módulo de realidade aumentada
          será disponibilizado brevemente.
        </p>

      </section>

    </div>

  </MissionLayout>

</template>
