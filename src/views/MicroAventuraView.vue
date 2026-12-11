<script setup>
import { Microscope } from 'lucide-vue-next'
import PhysicalActivity from '../components/PhysicalActivity.vue'

const steps = [
  {
    title: 'Encontra o laboratório',
    description:
      'Dirige-te à sala LB1, onde decorre a Micro Aventura.'
  },
  {
    title: 'Explora o mundo microscópico',
    description:
      'Utiliza os microscópios para observar estruturas invisíveis a olho nu.'
  },
  {
    title: 'Descobre e investiga',
    description:
      'Observa as diferentes amostras e descobre os detalhes do mundo microscópico.'
  },
  {
    title: 'Desbloqueia a recompensa',
    description:
      'Lê o QR Code disponibilizado na sala LB1 e conquista 200 XP.'
  }
]
</script>

<template>
  <PhysicalActivity
    mission-id="micro"
    number="05"
    title="EXPLORE THE INVISIBLE"
    subtitle="MICRO AVENTURA"
    color="#a78bfa"
    :icon="Microscope"
    heading="Descobre um mundo invisível."
    description="Embarca numa aventura científica e descobre um mundo fascinante através dos microscópios."
    details="Explora estruturas invisíveis a olho nu e descobre como a ciência e a tecnologia nos permitem compreender melhor o mundo que nos rodeia."
    location="Sala LB1"
    qr-code="CODE-EXPERIENCE-MICRO-2026"
    :steps="steps"
  />
</template>