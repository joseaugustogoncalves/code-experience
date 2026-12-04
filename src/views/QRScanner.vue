
<script setup>

import { Palette } from 'lucide-vue-next'

import PhysicalActivity from '../components/PhysicalActivity.vue'

const steps = [

  {
    title: 'Encontra o mural',

    description:
      'Dirige-te ao espaço onde está instalado o Digital Wall.'
  },

  {
    title: 'Cria a tua mensagem',

    description:
      'Utiliza a tua criatividade para desenvolver uma contribuição digital.'
  },

  {
    title: 'Deixa a tua marca',

    description:
      'Adiciona a tua criação ao mural coletivo do Dia do Patrono.'
  },

  {
    title: 'Desbloqueia a recompensa',

    description:
      'Lê o QR Code disponibilizado no local e conquista 200 XP.'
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
      Participa numa experiência coletiva
      de criatividade digital e deixa a tua
      marca no Dia do Patrono.
    "

    details="
      Descobre como a programação,
      o design e a tecnologia podem
      transformar ideias individuais
      numa criação coletiva.
    "

    location="CTE · Local a definir"

    qr-code="CODE-EXPERIENCE-WALL-2026"

    :steps="steps"

  />

</template>
