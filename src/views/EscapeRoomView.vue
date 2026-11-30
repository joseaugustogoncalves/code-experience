<script setup>
import { LockKeyhole, Target, Clock, Users, Smartphone, ArrowRight } from 'lucide-vue-next'

import { ref } from 'vue'

const showMessage = ref(false)
</script>

<template>
  <main class="page-container">
    <section class="activity-hero escape-hero">
      <span class="hero-number">EXPERIÊNCIA 01</span>

      <LockKeyhole :size="80" :stroke-width="1.3" />

      <h1>Escape Room</h1>

      <p>O mistério do Patrono</p>
    </section>

    <section class="activity-details">
      <h2>Aceitas o desafio?</h2>

      <p>
        Uma mensagem secreta encontra-se escondida na escola. Resolve os enigmas, descobre as pistas
        e desbloqueia o mistério do Patrono.
      </p>

      <div class="info-item">
        <Target />
        <div>
          <strong>Objetivo</strong>
          <p>Descobrir a mensagem secreta.</p>
        </div>
      </div>

      <div class="info-item">
        <Clock />
        <div>
          <strong>Duração</strong>
          <p>20 a 30 minutos.</p>
        </div>
      </div>

      <div class="info-item">
        <Users />
        <div>
          <strong>Participação</strong>
          <p>Individual ou em equipa.</p>
        </div>
      </div>

      <div class="info-item">
        <Smartphone />
        <div>
          <strong>Equipamento</strong>
          <p>O teu telemóvel.</p>
        </div>
      </div>

      <button class="primary-button" @click="showMessage = true">
        Começar o desafio
        <ArrowRight :size="20" />
      </button>

      <p v-if="showMessage" class="notice">As missões estarão disponíveis em breve.</p>
    </section>
  </main>
</template>
