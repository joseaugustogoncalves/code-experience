
<script setup>
import { ref } from 'vue'

import {
  ArrowUpRight,
  Terminal,
  Zap
} from 'lucide-vue-next'

import DigitalPassport from '../components/DigitalPassport.vue'
import ActivityCard from '../components/ActivityCard.vue'
import InstallApp from '../components/InstallApp.vue'
import { activities } from '../data/activities'

const activitiesSection = ref(null)

function scrollToActivities() {
  activitiesSection.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}
</script>

<template>

  <div class="home-view">

    <!-- HERO -->

    <section class="hero">

      <div class="container hero-inner">

        <div class="hero-content">

          <div class="hero-tag">
            <Zap :size="14" />
            DIA DO PATRONO / 2026–27
          </div>

          <div class="hero-code">
            // THE FUTURE STARTS HERE
          </div>

          <h1 class="hero-title">
            BREAK THE RULES.
            <span class="hero-highlight">
              WRITE THE CODE<span class="cursor">_</span>
            </span>
          </h1>

          <p class="hero-description">
            Não sejas apenas um utilizador de tecnologia.
            <br>
            <strong>Torna-te quem a cria.</strong>
          </p>

          <button
            class="btn-primary"
            type="button"
            @click="scrollToActivities"
          >
            INICIAR MISSÃO
            <ArrowUpRight :size="20" />
          </button>

          <div class="hero-stats">
            <span>04 MISSÕES</span>
            <span>//</span>
            <span>800 XP</span>
            <span>//</span>
            <span>01 PASSAPORTE</span>
          </div>

        </div>

        <div
          class="hero-decoration"
          aria-hidden="true"
        >
          &lt;/&gt;
        </div>

      </div>

    </section>

    <!-- TICKER -->

    <div class="tech-ticker">

      <div class="ticker-track">

        <span>
          ✳ EXPLORE // CREATE // HACK YOUR FUTURE //
          CODE // INNOVATE // LEVEL UP //
        </span>

        <span aria-hidden="true">
          ✳ EXPLORE // CREATE // HACK YOUR FUTURE //
          CODE // INNOVATE // LEVEL UP //
        </span>

      </div>

    </div>

    <!-- MAIN CONTENT -->

    <main class="container home-content">

      <!-- PASSPORT -->

      <section class="passport-section">

        <div class="section-label">
          <Terminal :size="16" />
          01 // PLAYER_PROFILE
        </div>

        <DigitalPassport />
        <InstallApp />
      </section>

      <!-- ACTIVITIES -->

      <section
        id="activities"
        ref="activitiesSection"
        class="activities-section"
      >

        <div class="section-label">
          <Terminal :size="16" />
          02 // SELECT_YOUR_MISSION
        </div>

        <div class="section-heading">

          <h2 class="section-title">
            CHALLENGE
            <br>
            ACCEPTED<span>_</span>
          </h2>

          <div class="mission-counter">
            <strong>04</strong>
            <span>MISSIONS</span>
          </div>

        </div>

        <p class="section-description">
          Explora. Experimenta. Supera os desafios.
          Completa as missões e conquista
          o teu passaporte digital.
        </p>

        <div class="activities-grid">

          <ActivityCard
            v-for="(activity, index) in activities"
            :key="activity.id"
            :activity="activity"
            :index="index"
          />

        </div>

      </section>

      <!-- FINAL MESSAGE -->

      <section class="final-message">

        <div class="final-code">
          // YOUR NEXT LEVEL
        </div>

        <h2>
          THE FUTURE
          <br>
          IS YOURS<span>_</span>
        </h2>

        <p>O próximo nível começa contigo.</p>

        <div class="school-colors">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </section>

    </main>

  </div>

</template>

<style scoped>

.home-view {
  width: 100%;
  min-width: 0;
}

/* ==============================
   HERO
============================== */

.hero {
  position: relative;
  overflow: hidden;
  padding: 64px 0;

  background-color: #ffffff;

  background-image:
    linear-gradient(
      rgba(30, 75, 130, .07) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(30, 75, 130, .07) 1px,
      transparent 1px
    );

  background-size: 28px 28px;
}

.hero-inner {
  position: relative;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 950px;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 8px 12px;

  background: var(--yellow);
  color: var(--primary-dark);

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;

  transform: rotate(-1.5deg);
}

.hero-code {
  margin-top: 30px;

  color: var(--primary);
  font-family: var(--font-code);
  font-size: 11px;
}

.hero-title {
  margin: 20px 0 24px;

  font-family: var(--font-heading);
  font-size: clamp(42px, 6.8vw, 94px);
  font-weight: 700;

  line-height: .95;
  letter-spacing: -.075em;
}

.hero-highlight {
  display: block;
  color: var(--primary);
}

.cursor {
  animation: blink 1.2s step-end infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.hero-description {
  max-width: 600px;
  margin-bottom: 28px;

  color: var(--text-muted);
  font-size: 18px;
}

.hero-description strong {
  color: var(--primary-dark);
}

.hero-stats {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 32px;

  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 700;
}

.hero-decoration {
  position: absolute;
  top: 50%;
  right: -20px;

  transform: translateY(-50%);

  color: var(--primary);
  opacity: .06;

  font-family: var(--font-code);
  font-size: clamp(150px, 25vw, 360px);
  font-weight: 700;

  pointer-events: none;
  user-select: none;
}

/* ==============================
   TICKER
============================== */

.tech-ticker {
  width: 100%;
  overflow: hidden;

  padding: 12px 0;

  background: var(--yellow);
  border-block: 2px solid var(--primary-dark);
}

.ticker-track {
  display: flex;
  width: max-content;

  animation: ticker 24s linear infinite;
}

.ticker-track span {
  flex-shrink: 0;
  padding-right: 40px;

  white-space: nowrap;

  font-family: var(--font-code);
  font-size: 13px;
  font-weight: 700;
}

@keyframes ticker {
  to {
    transform: translateX(-50%);
  }
}

/* ==============================
   MAIN CONTENT
============================== */

.home-content {
  display: flex;
  flex-direction: column;
  gap: 56px;

  padding-top: 40px;
  padding-bottom: 56px;
}

.passport-section,
.activities-section {
  width: 100%;
  min-width: 0;
}

.activities-section {
  scroll-margin-top: 100px;
}

.section-label {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 20px;

  color: var(--primary);
  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;

  margin-bottom: 20px;
}

.section-title {
  font-size: clamp(34px, 5vw, 64px);
  line-height: .95;
  letter-spacing: -.06em;
}

.section-title span {
  color: var(--primary);
}

.section-description {
  max-width: 650px;
  margin-bottom: 28px;

  color: var(--text-muted);
  font-size: 16px;
}

.mission-counter {
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  font-family: var(--font-code);
}

.mission-counter strong {
  color: var(--primary);
  font-size: 56px;
  line-height: 1;
  letter-spacing: -4px;
}

.mission-counter span {
  font-size: 10px;
}

/* ==============================
   ACTIVITIES GRID
============================== */

/* DESKTOP — 4 COLUNAS */

.activities-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  align-items: stretch;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

@media (max-width: 1200px) {
  .activities-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .activities-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .activities-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ==============================
   FINAL MESSAGE
============================== */

.final-message {
  padding: 40px;

  background: var(--primary-dark);
  color: #ffffff;

  border-left: 6px solid var(--yellow);
}

.final-code {
  margin-bottom: 20px;

  color: var(--yellow);
  font-family: var(--font-code);
  font-size: 12px;
}

.final-message h2 {
  font-size: clamp(36px, 6vw, 76px);
  line-height: .95;
  letter-spacing: -.06em;
}

.final-message h2 span {
  color: var(--yellow);
}

.final-message p {
  margin-top: 20px;
  color: #b6cbe2;
}

.school-colors {
  display: flex;
  gap: 6px;
  margin-top: 24px;
}

.school-colors span {
  width: 24px;
  height: 24px;
}

.school-colors span:nth-child(1) {
  background: var(--yellow);
}

.school-colors span:nth-child(2) {
  background: var(--green);
}

.school-colors span:nth-child(3) {
  background: var(--orange);
}

.school-colors span:nth-child(4) {
  background: var(--primary-light);
}

/* ==============================
   TABLET
============================== */

@media (max-width: 1000px) {

  .activities-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }

  .hero {
    padding: 48px 0;
  }

}

/* ==============================
   MOBILE
============================== */

@media (max-width: 600px) {

  .hero {
    padding: 36px 0;
  }

  .hero-title {
    font-size: clamp(38px, 10vw, 60px);
    overflow-wrap: break-word;
  }

  .hero-code {
    margin-top: 24px;
    font-size: 10px;
  }

  .hero-tag {
    font-size: 10px;
  }

  .hero-description {
    font-size: 15px;
  }

  .hero-stats {
    gap: 8px;
    font-size: 9px;
  }

  .home-content {
    gap: 36px;
    padding-top: 28px;
    padding-bottom: 36px;
  }

  .activities-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));

    gap: 14px;
  }

  .section-label {
    font-size: 10px;
  }

  .section-heading {
    gap: 8px;
  }

  .section-title {
    font-size: clamp(30px, 8vw, 44px);
  }

  .mission-counter strong {
    font-size: 36px;
  }

  .mission-counter span {
    font-size: 8px;
  }

  .section-description {
    font-size: 14px;
  }

  .final-message {
    padding: 28px 20px;
  }

}
/* DESKTOP — 4 COLUNAS */

.activities-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: stretch;
    gap: 24px;
    width: 100%;
    min-width: 0;
}

/* TABLET — 2 COLUNAS */

@media (max-width: 1100px) {
    .activities-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }
}

/* MOBILE — 1 COLUNA */

@media (max-width: 600px) {
    .activities-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
    }
}
</style>
