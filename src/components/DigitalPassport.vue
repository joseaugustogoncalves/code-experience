
<script setup>
import { computed } from 'vue'

import {
  Fingerprint,
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Lock,
  CheckCircle,
  Trophy
} from 'lucide-vue-next'

import { usePassport } from '../composables/usePassport'

const { isCompleted } = usePassport()

const missions = [
  {
    id: 'escape',
    name: 'ESCAPE',
    icon: Terminal,
    color: '#f4ed32'
  },
  {
    id: 'ar',
    name: 'AR',
    icon: ScanFace,
    color: '#43d46b'
  },
  {
    id: 'motion',
    name: 'MOTION',
    icon: Gamepad2,
    color: '#f39222'
  },
  {
    id: 'wall',
    name: 'WALL',
    icon: Palette,
    color: '#498dc1'
  }
]

const xpPerMission = 200
const totalMissions = missions.length
const totalXP = totalMissions * xpPerMission

const completedCount = computed(() => {
  return missions.filter(
    mission => isCompleted(mission.id)
  ).length
})

const currentXP = computed(() => {
  return completedCount.value * xpPerMission
})

const progress = computed(() => {
  return (completedCount.value / totalMissions) * 100
})

const level = computed(() => {
  return completedCount.value + 1
})

const allCompleted = computed(() => {
  return completedCount.value === totalMissions
})

function formatNumber(number, digits = 2) {
  return String(number).padStart(digits, '0')
}
</script>

<template>

  <section
    class="digital-passport"
    :class="{ 'passport-completed': allCompleted }"
    aria-label="Passaporte digital"
  >

    <!-- SYSTEM STATUS -->

    <div class="passport-system">

      <div class="passport-online">

        <span class="online-dot"></span>

        SYSTEM READY // PLAYER_001

      </div>

      <Fingerprint
        :size="30"
        class="passport-fingerprint"
      />

    </div>

    <!-- PASSPORT HEADER -->

    <div class="passport-header">

      <div class="passport-heading">

        <h2 class="passport-title">
          DIGITAL
          <span>PASSPORT_</span>
        </h2>

        <p class="passport-subtitle">
          YOUR PROGRESS. YOUR JOURNEY.
        </p>

      </div>

      <div class="passport-counter">

        <strong>
          {{ completedCount }}/{{ totalMissions }}
        </strong>

        <span>MISSIONS</span>

      </div>

    </div>

    <!-- MISSION STAMPS -->

    <div class="passport-stamps">

      <div
        v-for="(mission, index) in missions"
        :key="mission.id"
        class="passport-stamp"
        :class="{
          completed: isCompleted(mission.id)
        }"
        :style="{
          '--mission-color': mission.color
        }"
        :aria-label="`${mission.name}: ${
          isCompleted(mission.id)
            ? 'Concluída'
            : 'Por concluir'
        }`"
      >

        <span class="stamp-number">
          MISSION_{{ formatNumber(index + 1) }}
        </span>

        <component
          :is="mission.icon"
          class="stamp-icon"
          :size="36"
        />

        <span class="stamp-name">
          {{ mission.name }}
        </span>

        <div class="stamp-status">

          <CheckCircle
            v-if="isCompleted(mission.id)"
            :size="16"
          />

          <Lock
            v-else
            :size="16"
          />

          <span>
            {{
              isCompleted(mission.id)
                ? 'COMPLETED'
                : 'PENDING'
            }}
          </span>

        </div>

      </div>

    </div>

    <!-- EXPERIENCE POINTS -->

    <div class="passport-xp">

      <span class="xp-label">
        EXPERIENCE POINTS
      </span>

      <div class="xp-value">

        <strong>
          {{ formatNumber(currentXP, 3) }}
        </strong>

        <span>
          / {{ totalXP }} XP
        </span>

      </div>

    </div>

    <!-- SEGMENTED PROGRESS BAR -->

    <div
      class="xp-progress"
      role="progressbar"
      aria-label="Progresso das missões"
      :aria-valuenow="progress"
      :aria-valuemin="0"
      :aria-valuemax="100"
    >

      <div
        v-for="segment in 20"
        :key="segment"
        class="xp-segment"
        :class="{
          active: segment <= progress / 5
        }"
      ></div>

    </div>

    <!-- PLAYER LEVEL -->

    <div class="passport-level">

      <span>
        LEVEL_{{ formatNumber(level) }}
      </span>

      <strong>
        {{ progress }}% COMPLETE
      </strong>

    </div>

    <!-- STATUS MESSAGE -->

    <div
      class="passport-message"
      aria-live="polite"
    >

      <Trophy
        v-if="allCompleted"
        :size="28"
        class="message-icon"
      />

      <Terminal
        v-else
        :size="28"
        class="message-icon"
      />

      <div class="message-content">

        <strong v-if="allCompleted">
          ALL MISSIONS COMPLETED
        </strong>

        <strong v-else>
          MISSION STATUS: IN PROGRESS
        </strong>

        <p v-if="allCompleted">
          Parabéns! Completaste todas as missões
          e conquistaste o teu passaporte digital.
        </p>

        <p v-else>
          Completa as quatro missões para
          desbloquear o teu passaporte digital.
        </p>

      </div>

    </div>

    <!-- PASSPORT FOOTER -->

    <div class="passport-footer">

      <span>CODE_EXPERIENCE // 2026</span>

      <div class="passport-colors">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </div>

  </section>

</template>

<style scoped>

/* =====================================
   PASSPORT VARIABLES
===================================== */

.digital-passport {
  --passport-bg: #10233b;
  --passport-surface: #192f49;
  --passport-border: #354960;
  --passport-muted: #9fb4ce;
  --passport-yellow: #f4ed32;
  --passport-green: #43d46b;
  --passport-blue: #1e4b82;

  --passport-font:
    'Space Grotesk', sans-serif;

  --passport-font-code:
    'Space Mono', monospace;

  --passport-font-gaming:
    'Chakra Petch', sans-serif;

  position: relative;
  overflow: hidden;

  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 32px;

  background: var(--passport-bg);
  color: #ffffff;

  border: 1px solid var(--passport-border);
  border-left: 6px solid var(--passport-green);
  border-radius: 0;

  box-shadow: 5px 5px 0 var(--passport-blue);

  font-family: var(--passport-font);
}

.digital-passport *,
.digital-passport *::before,
.digital-passport *::after {
  box-sizing: border-box;
}

/* =====================================
   TECHNOLOGY BACKGROUND
===================================== */

.digital-passport::before {
  content: '';
  position: absolute;
  inset: 0;

  background-image:
    linear-gradient(
      rgba(255, 255, 255, .035) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(255, 255, 255, .035) 1px,
      transparent 1px
    );

  background-size: 24px 24px;
  pointer-events: none;
}

.digital-passport > * {
  position: relative;
}

/* =====================================
   SYSTEM STATUS
===================================== */

.passport-system {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  margin-bottom: 24px;
}

.passport-online {
  display: flex;
  align-items: center;
  gap: 8px;

  min-width: 0;

  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 11px;
  letter-spacing: 1px;
}

.online-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;

  background: var(--passport-green);
  border-radius: 50%;

  box-shadow: 0 0 12px var(--passport-green);

  animation: online-pulse 2s infinite;
}

@keyframes online-pulse {
  50% {
    opacity: .4;
  }
}

.passport-fingerprint {
  flex-shrink: 0;
  color: var(--passport-yellow);
}

/* =====================================
   PASSPORT HEADER
===================================== */

.passport-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  padding-bottom: 24px;
  margin-bottom: 24px;

  border-bottom: 1px solid var(--passport-border);
}

.passport-heading {
  min-width: 0;
}

.passport-title {
  margin: 0;

  color: #ffffff;

  font-family: var(--passport-font-gaming);
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 700;

  line-height: .95;
  letter-spacing: -2px;

  overflow-wrap: anywhere;
}

.passport-title span {
  color: var(--passport-yellow);
}

.passport-subtitle {
  margin: 12px 0 0;

  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 11px;
  letter-spacing: 1px;
}

/* =====================================
   MISSION COUNTER
===================================== */

.passport-counter {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.passport-counter strong {
  color: var(--passport-yellow);

  font-family: var(--passport-font-gaming);
  font-size: 64px;
  font-weight: 700;

  line-height: 1;
  letter-spacing: -4px;
}

.passport-counter span {
  margin-top: 8px;

  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 11px;
  letter-spacing: 2px;
}

/* =====================================
   MISSION STAMPS
===================================== */

.passport-stamps {
  display: grid;

  grid-template-columns:
    repeat(4, minmax(0, 1fr));

  align-items: stretch;
  gap: 16px;

  width: 100%;
  margin-bottom: 28px;
}

.passport-stamp {
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;

  min-width: 0;
  min-height: 160px;
  padding: 18px 10px;

  background: var(--passport-surface);
  color: #ffffff;

  border: 1px solid #526781;
  border-bottom: 4px solid var(--mission-color);

  transition:
    background .3s ease,
    color .3s ease,
    border-color .3s ease;
}

.stamp-number {
  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 10px;
}

.stamp-icon {
  width: 36px;
  height: 36px;

  color: var(--mission-color);
  stroke-width: 1.7;
}

.stamp-name {
  font-family: var(--passport-font-gaming);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
}

.stamp-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;

  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 9px;
}

.stamp-status svg {
  flex-shrink: 0;
}

/* =====================================
   COMPLETED MISSION
===================================== */

.passport-stamp.completed {
  background: var(--mission-color);
  color: #10233b;

  border-color: var(--mission-color);

  box-shadow: 0 0 20px #ffffff15;

  animation: mission-unlocked .4s ease;
}

.passport-stamp.completed .stamp-number,
.passport-stamp.completed .stamp-icon,
.passport-stamp.completed .stamp-status {
  color: #10233b;
}

@keyframes mission-unlocked {

  0% {
    transform: scale(.95);
  }

  60% {
    transform: scale(1.03);
  }

  100% {
    transform: scale(1);
  }

}

/* =====================================
   EXPERIENCE POINTS
===================================== */

.passport-xp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  margin-bottom: 14px;
}

.xp-label {
  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 12px;
  letter-spacing: .5px;
}

.xp-value {
  display: flex;
  align-items: baseline;
  gap: 8px;

  font-family: var(--passport-font-code);
  white-space: nowrap;
}

.xp-value strong {
  color: var(--passport-yellow);

  font-size: 34px;
  font-weight: 700;
  line-height: 1;
}

.xp-value span {
  color: var(--passport-muted);
  font-size: 13px;
}

/* =====================================
   SEGMENTED PROGRESS BAR
===================================== */

.xp-progress {
  display: grid;

  grid-template-columns:
    repeat(20, minmax(0, 1fr));

  gap: 5px;
  width: 100%;
}

.xp-segment {
  height: 14px;

  background: var(--passport-border);

  transition:
    background .4s ease,
    box-shadow .4s ease;
}

.xp-segment.active {
  background: var(--passport-green);

  box-shadow: 0 0 8px #43d46b55;
}

/* =====================================
   PLAYER LEVEL
===================================== */

.passport-level {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  margin-top: 16px;

  font-family: var(--passport-font-code);
  font-size: 12px;
}

.passport-level span {
  color: var(--passport-muted);
}

.passport-level strong {
  color: var(--passport-yellow);
}

/* =====================================
   MISSION MESSAGE
===================================== */

.passport-message {
  display: flex;
  align-items: center;
  gap: 16px;

  margin-top: 28px;
  padding: 18px;

  background: #0c1c30;
  border: 1px solid var(--passport-border);
}

.message-icon {
  flex-shrink: 0;
  color: var(--passport-yellow);
}

.message-content {
  min-width: 0;
}

.passport-message strong {
  color: #ffffff;

  font-family: var(--passport-font-code);
  font-size: 12px;
  font-weight: 700;

  overflow-wrap: anywhere;
}

.passport-message p {
  margin: 6px 0 0;

  color: var(--passport-muted);

  font-size: 14px;
  line-height: 1.5;
}

/* =====================================
   PASSPORT FOOTER
===================================== */

.passport-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 24px;
  padding-top: 16px;

  border-top: 1px solid var(--passport-border);

  color: var(--passport-muted);

  font-family: var(--passport-font-code);
  font-size: 10px;
}

.passport-colors {
  display: flex;
  gap: 4px;
}

.passport-colors span {
  width: 14px;
  height: 14px;
}

.passport-colors span:nth-child(1) {
  background: #f4ed32;
}

.passport-colors span:nth-child(2) {
  background: #2cad48;
}

.passport-colors span:nth-child(3) {
  background: #f39222;
}

.passport-colors span:nth-child(4) {
  background: #498dc1;
}

/* =====================================
   PASSPORT COMPLETED
===================================== */

.passport-completed {
  border-color: var(--passport-yellow);

  box-shadow: 5px 5px 0 var(--passport-yellow);
}

.passport-completed .passport-message {
  border-color: var(--passport-yellow);
}

.passport-completed .xp-segment.active {
  background: var(--passport-yellow);

  box-shadow: 0 0 10px #f4ed3255;
}

/* =====================================
   TABLET
===================================== */

@media (max-width: 900px) {

  .digital-passport {
    padding: 24px;
  }

  .passport-title {
    font-size: 42px;
  }

  .passport-counter strong {
    font-size: 48px;
  }

  .passport-stamps {
    gap: 12px;
  }

  .passport-stamp {
    min-height: 140px;
  }

  .stamp-number {
    font-size: 9px;
  }

  .stamp-status {
    font-size: 8px;
  }

}

/* =====================================
   MOBILE
===================================== */

@media (max-width: 600px) {

  .digital-passport {
    padding: 18px;

    border-left-width: 4px;

    box-shadow: 4px 4px 0 var(--passport-blue);
  }

  .passport-system {
    margin-bottom: 20px;
  }

  .passport-online {
    font-size: 9px;
    letter-spacing: 0;
  }

  .passport-fingerprint {
    width: 24px;
    height: 24px;
  }

  .passport-header {
    gap: 12px;

    padding-bottom: 20px;
    margin-bottom: 20px;
  }

  .passport-title {
    font-size: clamp(26px, 7vw, 36px);
    letter-spacing: -1px;
  }

  .passport-title span {
    display: block;
  }

  .passport-subtitle {
    font-size: 8px;
    letter-spacing: 0;
  }

  .passport-counter strong {
    font-size: 40px;
    letter-spacing: -2px;
  }

  .passport-counter span {
    font-size: 9px;
    letter-spacing: 1px;
  }

  /* DOIS CARIMBOS POR LINHA */

  .passport-stamps {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    gap: 12px;
    margin-bottom: 24px;
  }

  .passport-stamp {
    min-height: 140px;
    padding: 14px 8px;
    gap: 10px;
  }

  .stamp-icon {
    width: 32px;
    height: 32px;
  }

  .stamp-name {
    font-size: 16px;
  }

  .stamp-number {
    font-size: 9px;
  }

  .stamp-status {
    font-size: 8px;
  }

  .xp-label {
    font-size: 9px;
  }

  .xp-value {
    gap: 5px;
  }

  .xp-value strong {
    font-size: 26px;
  }

  .xp-value span {
    font-size: 10px;
  }

  .xp-progress {
    gap: 3px;
  }

  .xp-segment {
    height: 12px;
  }

  .passport-level {
    font-size: 10px;
  }

  .passport-message {
    align-items: flex-start;

    padding: 14px;
    gap: 12px;
    margin-top: 22px;
  }

  .passport-message strong {
    font-size: 10px;
  }

  .passport-message p {
    font-size: 12px;
  }

  .passport-footer {
    font-size: 8px;
  }

  .passport-colors span {
    width: 12px;
    height: 12px;
  }

}

/* =====================================
   SMALL MOBILE
===================================== */

@media (max-width: 360px) {

  .digital-passport {
    padding: 12px;
  }

  .passport-title {
    font-size: 24px;
  }

  .passport-counter strong {
    font-size: 32px;
  }

  .passport-stamps {
    gap: 8px;
  }

  .passport-stamp {
    min-height: 125px;
    padding: 10px 4px;
  }

  .stamp-name {
    font-size: 14px;
  }

  .passport-message {
    padding: 10px;
  }

}

/* =====================================
   ACCESSIBILITY
===================================== */

@media (prefers-reduced-motion: reduce) {

  .online-dot,
  .passport-stamp.completed {
    animation: none;
  }

  .passport-stamp,
  .xp-segment {
    transition: none;
  }

}

</style>
