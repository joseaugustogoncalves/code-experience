
<script setup>
import { ref } from 'vue'

import {
  Terminal,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-vue-next'

import MissionLayout from '../components/MissionLayout.vue'

const started = ref(false)

function startMission() {
  started.value = true
}
</script>

<template>

  <MissionLayout
    mission-id="escape"
    number="01"
    title="HACK THE SYSTEM"
    subtitle="ESCAPE ROOM"
    color="#f4ed32"
    :icon="Terminal"
  >

    <div class="mission-grid">

      <section class="mission-panel">

        <div class="mission-panel-label">
          <ShieldAlert :size="16" />
          // YOUR_OBJECTIVE
        </div>

        <h2>O sistema foi bloqueado.</h2>

        <p>
          Uma falha comprometeu o sistema.
          A tua missão é resolver um conjunto
          de desafios e recuperar o acesso.
        </p>

        <p>
          Utiliza o raciocínio lógico,
          a criatividade e os teus conhecimentos
          de tecnologia.
        </p>

        <ol class="mission-steps">

          <li class="mission-step">

            <span class="mission-step-number">01</span>

            <div>
              <strong>Analisa as pistas</strong>
              <p>Observa cuidadosamente cada desafio.</p>
            </div>

          </li>

          <li class="mission-step">

            <span class="mission-step-number">02</span>

            <div>
              <strong>Resolve os enigmas</strong>
              <p>Descobre os códigos necessários.</p>
            </div>

          </li>

          <li class="mission-step">

            <span class="mission-step-number">03</span>

            <div>
              <strong>Desbloqueia o sistema</strong>
              <p>Conclui a missão e conquista 200 XP.</p>
            </div>

          </li>

        </ol>

      </section>

      <section class="mission-panel mission-panel-dark">

        <div class="mission-panel-label">
          // ACCESS_TERMINAL
        </div>

        <h2>Ready to hack?</h2>

        <div class="mission-placeholder">

          <Terminal :size="72" />

          <p>
            {{
              started
                ? 'CHALLENGE_MODULE_PENDING'
                : 'SYSTEM LOCKED'
            }}
          </p>

        </div>

        <button
          type="button"
          class="mission-action"
          :disabled="started"
          @click="startMission"
        >
          INICIAR MISSÃO
          <ArrowUpRight :size="22" />
        </button>

        <p
          v-if="started"
          class="mission-feedback"
          role="status"
        >
          Os desafios serão disponibilizados
          brevemente.
        </p>

      </section>

    </div>

  </MissionLayout>

</template>
