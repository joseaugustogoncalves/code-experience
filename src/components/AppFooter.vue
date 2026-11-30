<script setup>
const base = import.meta.env.BASE_URL
</script>

<template>
  <footer class="app-footer">
    <div class="institutional-logos">
      <img :src="`${base}images/logo-agrupamento.png`" alt="Agrupamento de Escolas José Afonso" />

      <img :src="`${base}images/logo-cte.png`" alt="CTE Informática e Digital" />
    </div>

    <p>Desenvolvido pelos alunos de programação.</p>

    <small> Escola Secundária José Afonso · Loures </small>
  </footer>
</template>
