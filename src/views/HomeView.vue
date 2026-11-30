<script setup>
import DigitalPassport from '../components/DigitalPassport.vue'
import ActivityCard from '../components/ActivityCard.vue'
import { activities } from '../data/activities'
</script>

<template>
  <main class="page-container">
    <section class="welcome">
      <span class="eyebrow">DIA DO PATRONO</span>

      <h1>Olá, explorador!</h1>

      <p>Quatro experiências. Um desafio. Descobre o teu potencial.</p>
    </section>

    <DigitalPassport />

    <section class="activities-section">
      <h2>Escolhe a tua experiência</h2>

      <p class="section-description">Completa as atividades e conquista as quatro medalhas.</p>

      <div class="activities-list">
        <ActivityCard v-for="activity in activities" :key="activity.id" :activity="activity" />
      </div>
    </section>
  </main>
</template>
