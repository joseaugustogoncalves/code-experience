<script setup>
import { CodeXml, ArrowLeft } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <RouterLink
        v-if="route.name !== 'home'"
        to="/"
        class="back-button"
        aria-label="Voltar ao início"
      >
        <ArrowLeft :size="23" />
      </RouterLink>

      <RouterLink to="/" class="brand">
        <CodeXml :size="32" />

        <div>
          <strong>CODE EXPERIENCE</strong>
          <small>Dia do Patrono</small>
        </div>
      </RouterLink>

      <div class="brand-squares">
        <span class="square yellow"></span>
        <span class="square green"></span>
        <span class="square orange"></span>
      </div>
    </div>
  </header>
</template>
