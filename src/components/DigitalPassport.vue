<script setup>
import { computed } from 'vue'

import {
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Microscope,
  Lock,
  CheckCircle,
  Trophy,
  Zap
} from 'lucide-vue-next'

import { activities } from '../data/activities'
import { usePassport } from '../composables/usePassport'

const {
  completedCount,
  totalActivities,
  remainingActivities,
  totalPoints,
  maxPoints,
  progress,
  isMaster,
  isCompleted
} = usePassport()

const icons = [
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Microscope
]

const colors = [
  '#f4ed32',
  '#43d46b',
  '#f39222',
  '#498dc1',
  '#a78bfa'
]

const totalSegments = 20

const activeSegments = computed(() =>
  Math.round((progress.value / 100) * totalSegments)
)

const level = computed(() => completedCount.value + 1)

const levelName = computed(() => {
  if (isMaster.value) {
    return 'CODE MASTER'
  }

  if (completedCount.value === 0) {
    return 'ROOKIE'
  }

  if (progress.value < 50) {
    return 'EXPLORER'
  }

  if (progress.value < 80) {
    return 'HACKER'
  }

  return 'EXPERT'
})
</script>

<template>
  <section class="digital-passport">

    <!-- HEADER -->

    <div class="passport-header">
      <div class="passport-heading">
        <div class="passport-icon">
          <Terminal :size="28" />
        </div>

        <div>
          <span class="passport-label">
            YOUR PERSONAL PROGRESS
          </span>

          <h2 class="passport-title">
            DIGITAL PASSPORT<span>_</span>
          </h2>
        </div>
      </div>

      <div class="level-badge">
        LEVEL_{{ String(level).padStart(2, '0') }}
      </div>
    </div>

    <!-- STATISTICS -->

    <div class="passport-stats">

      <div class="stat-item">
        <span class="stat-label">
          EXPERIENCE POINTS
        </span>

        <div class="stat-value xp-value">
          <Zap :size="24" />

          <strong>{{ totalPoints }}</strong>

          <span>/ {{ maxPoints }} XP</span>
        </div>
      </div>

      <div class="stat-item">
        <span class="stat-label">
          MISSIONS COMPLETED
        </span>

        <div class="stat-value">
          <strong>{{ completedCount }}</strong>

          <span>/ {{ totalActivities }}</span>
        </div>
      </div>

      <div class="stat-item">
        <span class="stat-label">
          CURRENT STATUS
        </span>

        <div class="status-value">
          {{ levelName }}
        </div>
      </div>

    </div>

    <!-- PROGRESS -->

    <div class="progress-section">

      <div class="progress-header">
        <span>MISSION PROGRESS</span>
        <strong>{{ progress }}%</strong>
      </div>

      <div
        class="progress-bar"
        role="progressbar"
        aria-label="Progresso das missões"
        :aria-valuenow="progress"
        :aria-valuemin="0"
        :aria-valuemax="100"
      >
        <span
          v-for="segment in totalSegments"
          :key="segment"
          class="progress-segment"
          :class="{
            active: segment <= activeSegments
          }"
        />
      </div>

    </div>

    <!-- MISSIONS -->

    <div class="missions-header">
      <span>COLLECT YOUR STAMPS_</span>

      <span>
        {{ completedCount }}/{{ totalActivities }}
      </span>
    </div>

    <div class="missions-grid">

      <RouterLink
        v-for="(activity, index) in activities"
        :key="activity.id"
        :to="activity.route"
        class="mission-stamp"
        :class="{
          completed: isCompleted(activity.id)
        }"
        :style="{
          '--stamp-color': colors[index] || '#f4ed32'
        }"
      >

        <div class="stamp-header">

          <span>
            MISSION_{{ String(index + 1).padStart(2, '0') }}
          </span>

          <CheckCircle
            v-if="isCompleted(activity.id)"
            :size="17"
            class="stamp-check"
          />

          <Lock
            v-else
            :size="16"
            class="stamp-lock"
          />

        </div>

        <div class="stamp-icon">
          <component
            :is="icons[index] || Terminal"
            :size="38"
          />
        </div>

        <h3 class="stamp-title">
          {{ activity.title }}
        </h3>

        <span class="stamp-points">
          +{{ activity.points }} XP
        </span>

        <div class="stamp-status">
          {{
            isCompleted(activity.id)
              ? 'COMPLETED'
              : 'LOCKED'
          }}
        </div>

      </RouterLink>

    </div>

    <!-- FOOTER -->

    <div v-if="isMaster" class="master-panel">

      <Trophy :size="42" />

      <div>
        <h3>CODE MASTER_</h3>

        <p>
          Parabéns! Concluíste todas as missões
          do Code Experience.
        </p>
      </div>

    </div>

    <div v-else class="passport-footer">

      <div class="footer-status">
        <span class="status-dot"></span>
        KEEP EXPLORING_
      </div>

      <span>
        {{ remainingActivities }}
        {{ remainingActivities === 1
          ? 'MISSION LEFT'
          : 'MISSIONS LEFT' }}
      </span>

    </div>

  </section>
</template>

<style scoped>
.digital-passport {
  position: relative;

  width: 100%;
  min-width: 0;

  padding: 32px;

  background-color: #10233b;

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

  color: #ffffff;

  border: 2px solid #10233b;
  box-shadow: 6px 6px 0 #498dc1;
}

/* HEADER */

.passport-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;

  padding-bottom: 24px;
  margin-bottom: 28px;

  border-bottom: 1px solid rgba(255, 255, 255, .2);
}

.passport-heading {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.passport-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 56px;
  height: 56px;
  flex-shrink: 0;

  background: #f4ed32;
  color: #10233b;

  box-shadow: 4px 4px 0 #498dc1;
}

.passport-label {
  display: block;

  margin-bottom: 6px;

  font-family: var(--font-code);
  font-size: 10px;
  font-weight: 700;

  letter-spacing: 1px;
  color: #aab9ca;
}

.passport-title {
  font-family: var(--font-gaming);
  font-size: clamp(24px, 4vw, 38px);
  line-height: 1;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.passport-title span {
  color: #f4ed32;
}

.level-badge {
  padding: 10px 14px;

  background: #f4ed32;
  color: #10233b;

  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

/* STATISTICS */

.passport-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  margin-bottom: 30px;
}

.stat-item {
  min-width: 0;
}

.stat-label {
  display: block;

  margin-bottom: 10px;

  font-family: var(--font-code);
  font-size: 10px;
  font-weight: 700;

  letter-spacing: 1px;
  color: #aab9ca;
}

.stat-value {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;

  font-family: var(--font-gaming);
}

.stat-value strong {
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1;
}

.stat-value span {
  font-family: var(--font-code);
  font-size: 13px;
  color: #aab9ca;
}

.xp-value {
  color: #f4ed32;
}

.xp-value svg {
  align-self: center;
}

.status-value {
  font-family: var(--font-gaming);
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 700;

  color: #43d46b;
}

/* PROGRESS */

.progress-section {
  margin-bottom: 30px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 12px;

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
}

.progress-header strong {
  color: #f4ed32;
}

.progress-bar {
  display: grid;
  grid-template-columns: repeat(20, minmax(0, 1fr));
  gap: 5px;
}

.progress-segment {
  height: 14px;
  background: #34465c;

  transition: background .2s ease;
}

.progress-segment.active {
  background: #f4ed32;
}

/* MISSIONS */

.missions-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 16px;

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
  color: #aab9ca;
}

.missions-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.mission-stamp {
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 190px;

  padding: 14px;

  background: rgba(255, 255, 255, .04);
  color: #ffffff;

  border: 2px dashed #52647a;

  text-decoration: none;

  transition:
    transform .2s ease,
    border-color .2s ease,
    background .2s ease;
}

.mission-stamp:hover {
  transform: translateY(-4px);
  border-color: var(--stamp-color);
}

.stamp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;

  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 700;

  color: #aab9ca;
}

.stamp-header svg {
  flex-shrink: 0;
}

.stamp-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 66px;

  color: var(--stamp-color);
}

.stamp-title {
  flex: 1;

  margin-bottom: 10px;

  font-family: var(--font-gaming);
  font-size: 17px;
  line-height: 1.1;

  text-align: center;
  text-transform: uppercase;
  overflow-wrap: break-word;
}

.stamp-points {
  margin-bottom: 12px;

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;

  color: var(--stamp-color);
  text-align: center;
}

.stamp-status {
  padding-top: 10px;

  border-top: 1px solid #52647a;

  font-family: var(--font-code);
  font-size: 10px;
  font-weight: 700;

  color: #aab9ca;
  text-align: center;
}

/* COMPLETED */

.mission-stamp.completed {
  background: var(--stamp-color);
  color: #10233b;

  border: 2px solid var(--stamp-color);
  box-shadow: 3px 3px 0 rgba(255, 255, 255, .3);
}

.mission-stamp.completed .stamp-header,
.mission-stamp.completed .stamp-icon,
.mission-stamp.completed .stamp-points,
.mission-stamp.completed .stamp-status {
  color: #10233b;
}

.mission-stamp.completed .stamp-status {
  border-color: rgba(16, 35, 59, .35);
}

/* FOOTER */

.passport-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 26px;
  padding-top: 20px;

  border-top: 1px solid rgba(255, 255, 255, .2);

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;

  color: #aab9ca;
}

.footer-status {
  display: flex;
  align-items: center;
  gap: 8px;

  color: #f4ed32;
}

.status-dot {
  width: 8px;
  height: 8px;

  background: #43d46b;
  border-radius: 50%;

  box-shadow: 0 0 10px #43d46b;
}

/* MASTER */

.master-panel {
  display: flex;
  align-items: center;
  gap: 20px;

  margin-top: 28px;
  padding: 24px;

  background: #f4ed32;
  color: #10233b;

  box-shadow: 4px 4px 0 #43d46b;
}

.master-panel svg {
  flex-shrink: 0;
}

.master-panel h3 {
  margin-bottom: 6px;

  font-family: var(--font-gaming);
  font-size: 28px;
}

.master-panel p {
  font-size: 14px;
  line-height: 1.5;
}

/* TABLET */

@media (max-width: 1000px) {
  .missions-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* MOBILE */

@media (max-width: 600px) {
  .digital-passport {
    padding: 20px;
    box-shadow: 4px 4px 0 #498dc1;
  }

  .passport-header {
    gap: 16px;
    margin-bottom: 24px;
  }

  .passport-heading {
    gap: 12px;
  }

  .passport-icon {
    width: 42px;
    height: 42px;
  }

  .passport-title {
    font-size: 24px;
  }

  .passport-label {
    font-size: 9px;
  }

  .passport-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .stat-item:last-child {
    grid-column: 1 / -1;
  }

  .stat-value strong {
    font-size: 32px;
  }

  .missions-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .mission-stamp {
    padding: 12px;
    min-height: 180px;
  }

  .stamp-title {
    font-size: 16px;
  }

  .progress-bar {
    gap: 3px;
  }

  .progress-segment {
    height: 12px;
  }

  .master-panel {
    padding: 16px;
    gap: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mission-stamp,
  .progress-segment {
    transition: none;
  }

  .mission-stamp:hover {
    transform: none;
  }
}
</style>