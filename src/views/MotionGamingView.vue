<script setup>
import PhysicalActivity from '../components/PhysicalActivity.vue'
import { activities } from '../data/activities'

const activity = activities.find((item) => item.id === 'motion-gaming')
</script>

<template>
  <PhysicalActivity :activity="activity" />
</template>
