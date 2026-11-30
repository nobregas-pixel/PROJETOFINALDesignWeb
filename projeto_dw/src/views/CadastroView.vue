<script setup>
import FormConta from '@/components/FormConta.vue'
</script>

<template>
  <article>
    <h2 class="titulo-pagina">Login do cliente</h2>

    <section class="conta">
      <FormConta />
    </section>
  </article>
</template>

<style scoped>
.conta {
  max-width: 420px;
  margin: 0 auto;
}
h2{
  color: var(--menospreto);
}
</style>