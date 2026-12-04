<script setup>
import { CodeXml, ArrowLeft } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <RouterLink
        v-if="route.name !== 'home'"
        to="/"
        class="back-button"
        aria-label="Voltar ao início"
      >
        <ArrowLeft :size="23" />
      </RouterLink>

      <RouterLink to="/" class="brand">
        <CodeXml :size="32" />

        <div>
          <strong>CODE EXPERIENCE</strong>
          <small>Dia do Patrono</small>
        </div>
      </RouterLink>

      <div class="brand-squares">
        <span class="square yellow"></span>
        <span class="square green"></span>
        <span class="square orange"></span>
      </div>
    </div>
  </header>
</template>

<style scoped>

/* ============================
   APP HEADER
============================ */

.app-header {
  position: sticky;
  top: 0;
  z-index: 100;

  width: 100%;

  background: #ffffff;

  border-bottom: 2px solid #10233b;

  box-shadow: 0 4px 0 rgba(16, 35, 59, .05);
}

/* SCHOOL COLORS STRIPE */

.app-header::after {
  content: '';

  display: block;

  width: 100%;
  height: 4px;

  background: linear-gradient(
    to right,
    #1e4b82 0% 25%,
    #f4ed32 25% 50%,
    #2cad48 50% 75%,
    #f39222 75% 100%
  );
}

/* ============================
   HEADER CONTAINER
============================ */

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;

  width: calc(100% - 64px);
  max-width: 1200px;

  min-height: 84px;

  margin-inline: auto;
  padding-block: 14px;

  box-sizing: border-box;
}

/* ============================
   BRAND
============================ */

.brand {
  display: flex;
  align-items: center;
  gap: 14px;

  min-width: 0;

  color: #10233b;

  text-decoration: none;
}

/* CODE ICON */

.brand > svg {
  box-sizing: border-box;

  width: 48px;
  height: 48px;

  padding: 8px;

  flex-shrink: 0;

  background: #10233b;
  color: #f4ed32;

  border: 2px solid #10233b;

  box-shadow: 3px 3px 0 #498dc1;

  transition:
    transform .2s ease,
    box-shadow .2s ease;
}

.brand:hover > svg {
  transform: translate(-2px, -2px);

  box-shadow: 5px 5px 0 #498dc1;
}

/* BRAND TEXT */

.brand > div {
  display: flex;
  flex-direction: column;
  gap: 5px;

  min-width: 0;
}

.brand strong {
  display: block;

  font-family: 'Space Grotesk', sans-serif;
  font-size: 24px;
  font-weight: 700;

  line-height: 1;
  letter-spacing: -1.2px;

  color: #10233b;
}

.brand small {
  display: block;

  font-family: 'Space Mono', monospace;
  font-size: 10px;
  font-weight: 400;

  letter-spacing: 2px;
  text-transform: uppercase;

  color: #64748b;
}

/* ============================
   BACK BUTTON
============================ */

.back-button {
  display: grid;
  place-items: center;

  box-sizing: border-box;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  background: #ffffff;
  color: #10233b;

  border: 2px solid #10233b;

  box-shadow: 3px 3px 0 #10233b;

  transition:
    background .2s ease,
    transform .2s ease,
    box-shadow .2s ease;
}

.back-button:hover {
  background: #f4ed32;

  transform: translate(-2px, -2px);

  box-shadow: 5px 5px 0 #10233b;
}

.back-button:active {
  transform: translate(2px, 2px);

  box-shadow: 1px 1px 0 #10233b;
}

/* ============================
   SCHOOL COLOR SQUARES
============================ */

.brand-squares {
  display: flex;
  align-items: center;
  gap: 6px;

  margin-left: auto;

  flex-shrink: 0;
}

.square {
  display: block;

  width: 22px;
  height: 22px;

  transition: transform .2s ease;
}

.square.yellow {
  background: #f4ed32;
}

.square.green {
  background: #2cad48;
}

.square.orange {
  background: #f39222;
}

.brand-squares:hover .square:nth-child(1) {
  transform: translateY(-4px);
}

.brand-squares:hover .square:nth-child(2) {
  transform: translateY(-8px);
}

.brand-squares:hover .square:nth-child(3) {
  transform: translateY(-12px);
}

/* ============================
   TABLET
============================ */

@media (max-width: 768px) {

  .header-content {
    width: calc(100% - 40px);

    min-height: 72px;
    gap: 14px;
  }

  .brand strong {
    font-size: 21px;
  }

  .brand > svg {
    width: 42px;
    height: 42px;
  }

  .square {
    width: 18px;
    height: 18px;
  }

}

/* ============================
   MOBILE
============================ */

@media (max-width: 600px) {

  .header-content {
    width: calc(100% - 32px);

    min-height: 64px;
    gap: 10px;

    padding-block: 12px;
  }

  .brand {
    gap: 8px;
  }

  .brand > svg {
    width: 36px;
    height: 36px;

    padding: 5px;

    box-shadow: 2px 2px 0 #498dc1;
  }

  .brand strong {
    font-size: 16px;
    letter-spacing: -.7px;
  }

  .brand small {
    font-size: 8px;
    letter-spacing: 1px;
  }

  .back-button {
    width: 34px;
    height: 34px;

    box-shadow: 2px 2px 0 #10233b;
  }

  .back-button svg {
    width: 18px;
    height: 18px;
  }

  .brand-squares {
    gap: 3px;
  }

  .square {
    width: 10px;
    height: 10px;
  }

}

/* ============================
   SMALL MOBILE
============================ */

@media (max-width: 360px) {

  .header-content {
    gap: 8px;
  }

  .brand {
    gap: 6px;
  }

  .brand strong {
    font-size: 14px;
  }

  .brand small {
    font-size: 7px;
  }

  .brand > svg {
    width: 30px;
    height: 30px;
  }

  .square {
    width: 8px;
    height: 8px;
  }

}

/* ============================
   ACCESSIBILITY
============================ */

.brand:focus-visible,
.back-button:focus-visible {
  outline: 3px solid #498dc1;
  outline-offset: 5px;
}

@media (prefers-reduced-motion: reduce) {

  .brand > svg,
  .back-button,
  .square {
    transition: none;
  }

}

</style>

