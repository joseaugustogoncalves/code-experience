
<script setup>
import {
  ArrowLeft,
  Terminal,
  Zap,
  CheckCircle,
  Lock
} from 'lucide-vue-next'

import { usePassport } from '../composables/usePassport'

const { isCompleted } = usePassport()

defineProps({
  missionId: {
    type: String,
    required: true
  },
  number: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#f4ed32'
  },
  icon: {
    type: [Object, Function],
    required: true
  }
})
</script>

<template>

  <div
    class="mission-page"
    :style="{ '--mission-color': color }"
  >

    <!-- NAVIGATION -->

    <div class="container mission-navigation">

      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="18" />
        VOLTAR À BASE
      </RouterLink>

      <span class="navigation-code">
        CODE_EXPERIENCE // {{ number }}
      </span>

    </div>

    <!-- HERO -->

    <section class="mission-hero">

      <div class="container mission-hero-inner">

        <div class="mission-hero-content">

          <div class="mission-tag">
            <Zap :size="16" />
            MISSION_{{ number }}
          </div>

          <p class="mission-subtitle">
            // {{ subtitle }}
          </p>

          <h1 class="mission-title">
            {{ title }}<span>_</span>
          </h1>

          <div class="mission-meta">

            <span class="mission-xp">
              +200 XP
            </span>

            <span
              class="mission-status"
              :class="{
                completed: isCompleted(missionId)
              }"
            >

              <CheckCircle
                v-if="isCompleted(missionId)"
                :size="16"
              />

              <Lock v-else :size="16" />

              {{
                isCompleted(missionId)
                  ? 'COMPLETED'
                  : 'PENDING'
              }}

            </span>

          </div>

        </div>

        <div class="mission-hero-icon">

          <component :is="icon" />

        </div>

      </div>

    </section>

    <!-- TECH STRIPE -->

    <div class="mission-stripe">

      <div class="container stripe-inner">

        <span>CODE EXPERIENCE</span>
        <span>MISSION_{{ number }}</span>
        <span>+200 XP</span>

      </div>

    </div>

    <!-- MISSION CONTENT -->

    <main class="container mission-content">

      <div class="mission-content-label">
        <Terminal :size="18" />
        // MISSION_BRIEFING
      </div>

      <slot />

      <div
        v-if="isCompleted(missionId)"
        class="mission-success"
        role="status"
      >

        <CheckCircle :size="32" />

        <div>

          <strong>MISSION COMPLETED</strong>

          <p>
            Missão concluída. Os 200 XP foram
            adicionados ao teu passaporte digital.
          </p>

        </div>

      </div>

    </main>

  </div>

</template>

<style scoped>

.mission-page {
  width: 100%;
  min-width: 0;
}

/* NAVIGATION */

.mission-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-block: 24px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

.back-link:hover {
  color: var(--primary);
}

.navigation-code {
  color: var(--text-muted);
  font-family: var(--font-code);
  font-size: 10px;
}

/* HERO */

.mission-hero {
  position: relative;
  overflow: hidden;
  padding-block: 64px;

  background-color: var(--mission-color);

  background-image:
    linear-gradient(
      rgba(16, 35, 59, .08) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(16, 35, 59, .08) 1px,
      transparent 1px
    );

  background-size: 28px 28px;

  color: #10233b;

  border-block: 2px solid #10233b;
}

.mission-hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  align-items: center;
  gap: 40px;
}

.mission-hero-content {
  min-width: 0;
}

.mission-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 8px 14px;

  background: #10233b;
  color: #ffffff;

  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;

  transform: rotate(-2deg);
}

.mission-subtitle {
  margin-top: 30px;

  font-family: var(--font-code);
  font-size: 13px;
  font-weight: 700;
}

.mission-title {
  margin: 18px 0 30px;

  font-family: var(--font-heading);
  font-size: clamp(42px, 7vw, 100px);
  font-weight: 700;

  line-height: .9;
  letter-spacing: -.07em;

  overflow-wrap: break-word;
}

.mission-title span {
  animation: cursor-blink 1.2s step-end infinite;
}

@keyframes cursor-blink {
  50% {
    opacity: 0;
  }
}

/* HERO ICON */

.mission-hero-icon {
  display: grid;
  place-items: center;

  width: 100%;
  aspect-ratio: 1;

  border: 2px solid #10233b;

  background: #ffffff20;

  box-shadow: 8px 8px 0 #10233b;
}

.mission-hero-icon svg {
  width: 110px;
  height: 110px;
  stroke-width: 1.5;
}

/* XP AND STATUS */

.mission-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.mission-xp,
.mission-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 14px;

  border: 1px solid #10233b;

  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

.mission-xp {
  background: #ffffff;
}

.mission-status.completed {
  background: #10233b;
  color: #ffffff;
}

/* STRIPE */

.mission-stripe {
  background: #10233b;
  color: #ffffff;
}

.stripe-inner {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;

  padding-block: 12px;

  font-family: var(--font-code);
  font-size: 10px;
}

/* MAIN CONTENT */

.mission-content {
  padding-top: 40px;
  padding-bottom: 48px;
}

.mission-content-label {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 24px;

  color: var(--primary);

  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

/* SUCCESS */

.mission-success {
  display: flex;
  align-items: center;
  gap: 20px;

  margin-top: 30px;
  padding: 24px;

  background: #10233b;
  color: #ffffff;

  border-left: 6px solid #43d46b;
}

.mission-success svg {
  flex-shrink: 0;
  color: #43d46b;
}

.mission-success strong {
  font-family: var(--font-code);
  font-size: 14px;
  color: #43d46b;
}

.mission-success p {
  margin-top: 8px;
  color: #b6cbe2;
  font-size: 14px;
}

/* TABLET */

@media (max-width: 900px) {

  .mission-hero-inner {
    grid-template-columns: minmax(0, 1fr) 150px;
    gap: 24px;
  }

  .mission-hero-icon svg {
    width: 80px;
    height: 80px;
  }

}

/* MOBILE */

@media (max-width: 600px) {

  .mission-navigation {
    padding-block: 18px;
  }

  .navigation-code {
    display: none;
  }

  .mission-hero {
    padding-block: 30px;
  }

  .mission-hero-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .mission-hero-icon {
    grid-row: 1;
    width: 76px;
    height: 76px;
    box-shadow: 4px 4px 0 #10233b;
  }

  .mission-hero-icon svg {
    width: 44px;
    height: 44px;
  }

  .mission-title {
    font-size: clamp(38px, 10vw, 58px);
    letter-spacing: -.06em;
  }

  .mission-subtitle {
    margin-top: 24px;
    font-size: 11px;
  }

  .mission-content {
    padding-top: 28px;
    padding-bottom: 32px;
  }

  .stripe-inner {
    font-size: 8px;
  }

  .mission-success {
    padding: 18px;
    align-items: flex-start;
  }

}

@media (prefers-reduced-motion: reduce) {

  .mission-title span {
    animation: none;
  }

}

</style>
