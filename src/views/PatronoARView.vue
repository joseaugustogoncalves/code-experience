<script setup>
import { ScanLine, Camera, MapPin, Smartphone, ArrowRight } from 'lucide-vue-next'

import { ref } from 'vue'

const showMessage = ref(false)
</script>

<template>
  <main class="page-container">
    <section class="activity-hero ar-hero">
      <span class="hero-number">EXPERIÊNCIA 02</span>

      <ScanLine :size="80" :stroke-width="1.3" />

      <h1>Patrono AR</h1>

      <p>Descobre uma nova realidade</p>
    </section>

    <section class="activity-details">
      <h2>José Afonso em realidade aumentada</h2>

      <p>
        Descobre a vida, a obra e o legado do Patrono através de uma experiência que combina o mundo
        real com conteúdos digitais.
      </p>

      <div class="info-item">
        <MapPin />
        <div>
          <strong>Local</strong>
          <p>Exposição do Patrono.</p>
        </div>
      </div>

      <div class="info-item">
        <Camera />
        <div>
          <strong>Como funciona?</strong>
          <p>Aponta a câmara do teu telemóvel para os cartazes da exposição.</p>
        </div>
      </div>

      <div class="info-item">
        <Smartphone />
        <div>
          <strong>Equipamento</strong>
          <p>Telemóvel com câmara e navegador compatível.</p>
        </div>
      </div>

      <button class="primary-button" @click="showMessage = true">
        Iniciar realidade aumentada
        <ArrowRight :size="20" />
      </button>

      <p v-if="showMessage" class="notice">A experiência AR estará disponível em breve.</p>
    </section>
  </main>
</template>
