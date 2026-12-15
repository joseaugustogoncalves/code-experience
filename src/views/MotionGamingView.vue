<script setup>
import { Gamepad2 } from 'lucide-vue-next'

import PhysicalActivity from '../components/PhysicalActivity.vue'

import { activities } from '../data/activities'

const activity = activities.find(
  item => item.id === 'motion-gaming'
)

const steps = [
  {
    title: 'Encontra a atividade',
    description:
      'Dirige-te à sala CTE1, onde decorre o Motion Gaming.',
  },
  {
    title: 'Prepara-te para jogar',
    description:
      'Posiciona-te em frente à câmara e segue as instruções.',
  },
  {
    title: 'Tu és o comando',
    description:
      'Utiliza os movimentos do teu corpo para controlar o jogo.',
  },
  {
    title: 'Desbloqueia a recompensa',
    description:
      'Lê o QR Code disponibilizado no final do jogo.',
  },
]
</script>

<template>
  <PhysicalActivity
    :mission-id="activity.id"
    :number="activity.number"
    title="YOU ARE THE CONTROLLER"
    subtitle="MOTION GAMING"
    color="#f39222"
    :icon="Gamepad2"
    heading="Tu és o comando."
    :description="activity.description"
    details="Descobre como a programação e a visão computacional conseguem transformar os movimentos do corpo em comandos."
    :location="activity.location"
    :qr-code="activity.qrCode"
    :steps="steps"
  />
</template>