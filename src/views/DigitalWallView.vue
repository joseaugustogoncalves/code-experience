<script setup>
import { Palette } from 'lucide-vue-next'

import PhysicalActivity from '../components/PhysicalActivity.vue'

import { activities } from '../data/activities'

const activity = activities.find(
  item => item.id === 'digital-wall'
)

const steps = [
  {
    title: 'Encontra o mural',
    description:
      'Dirige-te ao espaço onde está instalado o Digital Wall.',
  },
  {
    title: 'Cria a tua mensagem',
    description:
      'Utiliza a tua criatividade para desenvolver uma contribuição digital.',
  },
  {
    title: 'Deixa a tua marca',
    description:
      'Adiciona a tua criação ao mural coletivo do Dia do Patrono.',
  },
  {
    title: 'Desbloqueia a recompensa',
    description:
      'Lê o QR Code disponibilizado no local.',
  },
]
</script>

<template>
  <PhysicalActivity
    :mission-id="activity.id"
    :number="activity.number"
    title="LEAVE YOUR MARK"
    subtitle="DIGITAL WALL"
    color="#498dc1"
    :icon="Palette"
    heading="Deixa a tua marca."
    :description="activity.description"
    details="Descobre como a programação, o design e a tecnologia podem transformar ideias individuais numa criação coletiva."
    :location="activity.location"
    :qr-code="activity.qrCode"
    :steps="steps"
  />
</template>