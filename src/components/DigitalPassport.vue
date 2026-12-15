<script setup>
import {
  Trophy,
  Zap,
  Lock,
  CheckCircle,
  Terminal,
  ScanFace,
  Gamepad2,
  Palette,
  Microscope,
} from 'lucide-vue-next'

import { activities } from '../data/activities'
import { usePassport } from '../composables/usePassport'

const {
  completedCount,
  totalActivities,
  totalPoints,
  maxPoints,
  progress,
  currentLevel,
  levelName,
  pointsToNextLevel,
  isMaster,
  isCompleted,
} = usePassport()

const icons = {
  'escape-room': Terminal,
  'patrono-ar': ScanFace,
  'motion-gaming': Gamepad2,
  'digital-wall': Palette,
  micro: Microscope,
}

const colors = {
  'escape-room': '#f4ed32',
  'patrono-ar': '#43d46b',
  'motion-gaming': '#f39222',
  'digital-wall': '#498dc1',
  micro: '#a78bfa',
}
</script>

<template>
  <section class="passport">

    <!-- HEADER -->

    <header class="passport-header">

      <div>
        <span class="passport-label">
          PLAYER_PROFILE // ACTIVE
        </span>

        <h2>DIGITAL PASSPORT_</h2>

        <p>
          Completa as missões e desbloqueia
          o teu próximo nível.
        </p>
      </div>

      <div class="passport-trophy">
        <Trophy :size="42" />
      </div>

    </header>

    <!-- ESTATÍSTICAS -->

    <div class="passport-stats">

      <div class="stat">
        <span>EXPERIENCE POINTS</span>

        <strong>
          {{ totalPoints }}
          <small>/ {{ maxPoints }} XP</small>
        </strong>
      </div>

      <div class="stat">
        <span>MISSIONS COMPLETED</span>

        <strong>
          {{ completedCount }}
          <small>/ {{ totalActivities }}</small>
        </strong>
      </div>

      <div class="stat">
        <span>CURRENT LEVEL</span>

        <strong>
          {{ String(currentLevel).padStart(2, '0') }}
        </strong>

        <span class="level-name">
          {{ levelName }}
        </span>
      </div>

    </div>

    <!-- PROGRESSO -->

    <div class="progress-section">

      <div class="progress-header">
        <span>MISSION PROGRESS</span>
        <strong>{{ progress }}%</strong>
      </div>

      <div class="progress-bar">

        <div
          v-for="segment in 20"
          :key="segment"
          class="progress-segment"
          :class="{
            active: segment <= Math.round(progress / 5)
          }"
        ></div>

      </div>

      <p v-if="!isMaster" class="next-level">
        <Zap :size="16" />

        {{ pointsToNextLevel }} XP
        PARA O PRÓXIMO NÍVEL
      </p>

      <p v-else class="next-level master">
        <Trophy :size="18" />
        MAX LEVEL UNLOCKED
      </p>

    </div>

    <!-- MISSÕES -->

    <div class="stamps-grid">

      <RouterLink
        v-for="activity in activities"
        :key="activity.id"
        :to="activity.route"
        class="stamp"
        :class="{
          completed: isCompleted(activity.id)
        }"
        :style="{
          '--stamp-color': colors[activity.id] || '#ffffff'
        }"
      >

        <div class="stamp-header">

          <span>
            MISSION_{{ activity.number }}
          </span>

          <CheckCircle
            v-if="isCompleted(activity.id)"
            :size="18"
          />

          <Lock
            v-else
            :size="16"
          />

        </div>

        <div class="stamp-icon">

          <component
            :is="icons[activity.id] || Terminal"
            :size="34"
          />

        </div>

        <h3>{{ activity.title }}</h3>

        <span class="stamp-status">
          {{
            isCompleted(activity.id)
              ? 'COMPLETED'
              : 'PENDING'
          }}
        </span>

        <span class="stamp-points">
          +{{ activity.points }} XP
        </span>

      </RouterLink>

    </div>

    <!-- CODE MASTER -->

    <div v-if="isMaster" class="master-panel">

      <Trophy :size="42" />

      <div>
        <h3>CODE MASTER_</h3>

        <p>
          Todas as missões concluídas.
          Os XP não contam para a média.
          Mas deviam.
        </p>
      </div>

    </div>

  </section>
</template>

<style scoped>
.passport {
  padding: 32px;
  margin-block: 32px;

  background-color: #10233b;
  background-image:
    linear-gradient(#ffffff08 1px, transparent 1px),
    linear-gradient(90deg, #ffffff08 1px, transparent 1px);

  background-size: 24px 24px;

  color: #ffffff;

  border: 2px solid #10233b;
  box-shadow: 6px 6px 0 #498dc1;
}

.passport-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.passport-label {
  color: #43d46b;

  font-family: var(--font-code, monospace);
  font-size: 11px;
  font-weight: 700;
}

.passport-header h2 {
  margin: 12px 0;

  font-family: var(--font-heading, sans-serif);
  font-size: clamp(28px, 5vw, 48px);
  line-height: 1;
}

.passport-header p {
  color: #b6cbe2;
  font-size: 14px;
  line-height: 1.6;
}

.passport-trophy {
  display: grid;
  place-items: center;

  width: 76px;
  height: 76px;

  flex-shrink: 0;

  background: #f4ed32;
  color: #10233b;

  box-shadow: 4px 4px 0 #498dc1;
}

/* ESTATÍSTICAS */

.passport-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  margin-block: 28px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 10px;

  padding: 20px;

  background: #081727;
  border: 1px solid #34465c;
}

.stat > span {
  color: #b6cbe2;

  font-family: var(--font-code, monospace);
  font-size: 10px;
  font-weight: 700;
}

.stat strong {
  color: #f4ed32;

  font-family: var(--font-heading, sans-serif);
  font-size: clamp(24px, 4vw, 38px);
}

.stat small {
  color: #b6cbe2;
  font-size: 13px;
}

.stat .level-name {
  color: #43d46b;
}

/* PROGRESSO */

.progress-section {
  margin-block: 28px;
}

.progress-header {
  display: flex;
  justify-content: space-between;

  margin-bottom: 12px;

  font-family: var(--font-code, monospace);
  font-size: 12px;
}

.progress-bar {
  display: grid;
  grid-template-columns: repeat(20, minmax(0, 1fr));
  gap: 4px;
}

.progress-segment {
  height: 14px;
  background: #34465c;
}

.progress-segment.active {
  background: #43d46b;
}

.next-level {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-top: 12px;

  color: #f4ed32;

  font-family: var(--font-code, monospace);
  font-size: 11px;
}

.next-level.master {
  color: #43d46b;
}

/* MISSÕES */

.stamps-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.stamp {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  min-width: 0;
  padding: 16px 10px;

  background: #20364e;
  color: #ffffff;

  border: 2px dashed #52647a;

  text-align: center;
  text-decoration: none;

  transition: transform .2s ease;
}

.stamp:hover {
  transform: translateY(-3px);
}

.stamp.completed {
  border: 2px solid var(--stamp-color);
  box-shadow: 3px 3px 0 var(--stamp-color);
}

.stamp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;

  width: 100%;

  color: #b6cbe2;

  font-family: var(--font-code, monospace);
  font-size: 9px;
}

.stamp.completed .stamp-header {
  color: var(--stamp-color);
}

.stamp-icon {
  display: grid;
  place-items: center;

  width: 64px;
  height: 64px;

  background: #10233b;
  color: #8294aa;

  border: 1px solid #52647a;
}

.stamp.completed .stamp-icon {
  background: var(--stamp-color);
  color: #10233b;
  border-color: var(--stamp-color);
}

.stamp h3 {
  flex: 1;

  margin: 0;

  font-size: 14px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.stamp-status,
.stamp-points {
  font-family: var(--font-code, monospace);
  font-size: 10px;
  font-weight: 700;
}

.stamp-status {
  color: #aab9ca;
}

.stamp.completed .stamp-status {
  color: #43d46b;
}

.stamp-points {
  color: #f4ed32;
}

/* CODE MASTER */

.master-panel {
  display: flex;
  align-items: center;
  gap: 20px;

  margin-top: 28px;
  padding: 24px;

  background: #f4ed32;
  color: #10233b;
}

.master-panel svg {
  flex-shrink: 0;
}

.master-panel h3 {
  margin: 0 0 8px;
  font-size: 24px;
}

.master-panel p {
  margin: 0;
  font-size: 14px;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
  .stamps-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .passport {
    padding: 20px;
  }

  .passport-trophy {
    width: 50px;
    height: 50px;
  }

  .passport-trophy svg {
    width: 28px;
    height: 28px;
  }

  .passport-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .stat {
    padding: 14px 10px;
  }

  .stat:last-child {
    grid-column: 1 / -1;
  }

  .stamps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .progress-bar {
    gap: 3px;
  }

  .progress-segment {
    height: 10px;
  }

  .master-panel {
    padding: 16px;
  }
}
</style>