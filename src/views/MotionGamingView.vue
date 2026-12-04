
<script setup>

import { Gamepad2 } from 'lucide-vue-next'

import PhysicalActivity
  from '../components/PhysicalActivity.vue'

const steps = [

  {
    title: 'Dirige-te ao espaço Motion Gaming',

    description:
      'Encontra o computador onde decorre a atividade.'
  },

  {
    title: 'Experimenta os jogos',

    description:
      'Coloca-te em frente à câmara e utiliza os movimentos do teu corpo para controlar o videojogo.'
  },

  {
    title: 'Supera o desafio',

    description:
      'Experimenta os diferentes movimentos e descobre como o computador reconhece as tuas ações.'
  },

  {
    title: 'Regista a tua participação',

    description:
      'Depois de realizares a atividade, utiliza o teu telemóvel para ler o QR Code disponibilizado no local.'
  }

]

</script>

<template>

  <PhysicalActivity

    mission-id="motion"

    number="03"

    title="YOU ARE THE CONTROLLER"

    subtitle="MOTION GAMING"

    color="#f39222"

    :icon="Gamepad2"

    heading="O teu corpo é o comando."

    description="
      Imagina jogar um videojogo sem teclado,
      sem rato e sem comando. Nesta atividade,
      os movimentos do teu corpo transformam-se
      em comandos para controlar o jogo.
    "

    details="
      Através de uma câmara e de algoritmos
      de visão computacional, o computador
      consegue reconhecer os teus movimentos
      e utilizá-los para interagir com
      o ambiente virtual.
      Descobre como a programação e a inteligência
      artificial podem transformar a forma
      como interagimos com a tecnologia.
    "

    location="CTE — Sala a definir"

    qr-code="CODE-EXPERIENCE-MOTION-2026"

    :steps="steps"

  />

</template>
