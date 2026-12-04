
<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>

  <div class="app-layout">

    <AppHeader />

    <div class="app-content">
      <RouterView />
    </div>

    <AppFooter />

  </div>

</template>

<style scoped>

.app-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100vh;
}

.app-content {
  flex: 1;
  width: 100%;
  min-width: 0;
}

</style>
