
<script setup>
import {
  ArrowUp,
  Code2
} from 'lucide-vue-next'

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>

<template>

  <footer class="app-footer">

    <!-- CORES DA ESCOLA -->

    <div class="footer-stripe">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div class="container footer-inner">

      <div class="footer-main">

        <!-- BRAND -->

        <div class="footer-brand">

          <div class="footer-label">
            <Code2 :size="16" />
            // END_OF_TRANSMISSION
          </div>

          <h2 class="footer-title">
            CODE<br>
            EXPERIENCE<span>_</span>
          </h2>

          <p class="footer-description">
            Don't just use technology.<br>
            Build it.
          </p>

        </div>

        <!-- SCHOOL -->

        <div class="footer-school">

          <span class="footer-label">
            POWERED BY
          </span>

          <h3>CTE · Informática</h3>

          <p>
            Escola Secundária José Afonso
          </p>

          <p>
            Dia do Patrono · 2026/27
          </p>

        </div>

        <!-- BACK TO TOP -->

        <button
          type="button"
          class="back-to-top"
          aria-label="Voltar ao topo"
          @click="scrollToTop"
        >
          <ArrowUp :size="24" />
        </button>

      </div>

      <!-- FOOTER BOTTOM -->

      <div class="footer-bottom">

        <span class="copyright">
          © 2026 CODE EXPERIENCE
        </span>

        <div class="footer-status">

          <span class="status-dot"></span>

          SYSTEM ONLINE

        </div>

        <span class="footer-version">
          BUILD_1.0.0
        </span>

      </div>

    </div>

  </footer>

</template>

<style scoped>

.app-footer {
  width: 100%;
  margin-top: 40px;
  background: #10233b;
  color: #ffffff;
}

/* CORES INSTITUCIONAIS */

.footer-stripe {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 7px;
}

.footer-stripe span:nth-child(1) {
  background: var(--yellow);
}

.footer-stripe span:nth-child(2) {
  background: var(--green);
}

.footer-stripe span:nth-child(3) {
  background: var(--orange);
}

.footer-stripe span:nth-child(4) {
  background: var(--primary-light);
}

/* CONTAINER */

.footer-inner {
  padding-top: 48px;
  padding-bottom: 24px;
}

.footer-main {
  display: grid;
  grid-template-columns: 1.5fr 1fr auto;
  align-items: start;
  gap: 48px;
  padding-bottom: 40px;
}

/* BRAND */

.footer-label {
  display: flex;
  align-items: center;
  gap: 8px;

  margin-bottom: 18px;

  font-family: var(--font-code);
  font-size: 11px;
  letter-spacing: 1px;

  color: #9fb4ce;
}

.footer-title {
  font-family: var(--font-heading);
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 700;
  line-height: .95;
  letter-spacing: -.06em;
}

.footer-title span {
  color: var(--yellow);
}

.footer-description {
  margin-top: 20px;
  color: #a6bad1;
  font-size: 15px;
  line-height: 1.6;
}

/* SCHOOL */

.footer-school {
  border-left: 2px solid var(--primary-light);
  padding-left: 24px;
}

.footer-school .footer-label {
  color: var(--yellow);
}

.footer-school h3 {
  margin-bottom: 12px;
  font-family: var(--font-gaming);
  font-size: 23px;
}

.footer-school p {
  margin-bottom: 5px;
  color: #a6bad1;
  font-size: 14px;
}

/* BACK TO TOP */

.back-to-top {
  display: grid;
  place-items: center;

  width: 48px;
  height: 48px;

  border: 1px solid #526781;
  background: transparent;
  color: #ffffff;

  transition: .2s ease;
}

.back-to-top:hover {
  background: var(--yellow);
  color: var(--primary-dark);
  border-color: var(--yellow);
  transform: translateY(-4px);
}

/* FOOTER BOTTOM */

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;

  padding-top: 24px;
  border-top: 1px solid #354960;

  color: #9fb4ce;
  font-family: var(--font-code);
  font-size: 10px;
  letter-spacing: .5px;
}

.footer-status {
  display: flex;
  align-items: center;
  gap: 8px;

  color: #43d46b;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #43d46b;
  box-shadow: 0 0 10px #43d46b;
}

/* TABLET */

@media (max-width: 900px) {

  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .back-to-top {
    grid-column: 2;
    justify-self: end;
  }

}

/* MOBILE */

@media (max-width: 600px) {

  .app-footer {
    margin-top: 20px;
  }

  .footer-inner {
    padding-top: 32px;
    padding-bottom: 24px;
  }

  .footer-main {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-bottom: 28px;
  }

  .footer-title {
    font-size: 44px;
  }

  .footer-school {
    padding-left: 16px;
  }

  .back-to-top {
    grid-column: 1;
    justify-self: end;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

}

</style>
