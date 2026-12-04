
<script setup>

import { Palette } from 'lucide-vue-next'

import PhysicalActivity
  from '../components/PhysicalActivity.vue'

const steps = [

  {
    title: 'Encontra o Digital Wall',

    description:
      'Dirige-te ao espaço onde está instalado o mural digital.'
  },

  {
    title: 'Explora a aplicação',

    description:
      'Utiliza o computador disponibilizado para conhecer as ferramentas de criação digital.'
  },

  {
    title: 'Deixa a tua marca',

    description:
      'Cria uma contribuição original e adiciona-a ao mural coletivo do Dia do Patrono.'
  },

  {
    title: 'Regista a tua participação',

    description:
      'Depois de adicionares a tua contribuição, lê o QR Code disponibilizado no local com o teu telemóvel.'
  }

]

</script>

<template>

  <PhysicalActivity

    mission-id="wall"

    number="04"

    title="LEAVE YOUR MARK"

    subtitle="DIGITAL WALL"

    color="#498dc1"

    :icon="Palette"

    heading="Deixa a tua marca."

    description="
      O Digital Wall é um mural digital
      colaborativo, construído através das
      contribuições dos participantes
      do Dia do Patrono.
      Cada participante poderá deixar
      a sua marca nesta experiência coletiva.
    "

    details="
      Descobre como o desenvolvimento de software
      permite criar aplicações interativas
      que combinam criatividade, comunicação,
      arte e tecnologia.
      A tua contribuição fará parte
      de uma criação digital coletiva.
    "

    location="CTE — Local a definir"

    qr-code="CODE-EXPERIENCE-WALL-2026"

    :steps="steps"

  />

</template>
