<script setup>
import { Microscope } from 'lucide-vue-next'

import PhysicalActivity from '../components/PhysicalActivity.vue'

import { activities } from '../data/activities'

const activity = activities.find(
  item => item.id === 'micro'
)

const steps = [
  {
    title: 'Encontra o laboratório',
    description:
      'Dirige-te à sala LB1, onde decorre a Micro Aventura.',
  },
  {
    title: 'Explora o mundo microscópico',
    description:
      'Utiliza os microscópios para observar estruturas invisíveis a olho nu.',
  },
  {
    title: 'Descobre e investiga',
    description:
      'Observa as diferentes amostras e descobre os seus detalhes.',
  },
  {
    title: 'Desbloqueia a recompensa',
    description:
      'Lê o QR Code disponibilizado na sala LB1.',
  },
]
</script>

<template>
  <PhysicalActivity
    :mission-id="activity.id"
    :number="activity.number"
    title="EXPLORE THE INVISIBLE"
    subtitle="MICRO AVENTURA"
    color="#a78bfa"
    :icon="Microscope"
    heading="Descobre um mundo invisível."
    :description="activity.description"
    details="Explora estruturas invisíveis a olho nu e descobre como a ciência e a tecnologia nos permitem compreender melhor o mundo que nos rodeia."
    :location="activity.location"
    :qr-code="activity.qrCode"
    :steps="steps"
  />
</template>