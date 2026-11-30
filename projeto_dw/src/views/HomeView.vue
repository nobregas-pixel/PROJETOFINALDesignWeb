<script setup>
import { computed } from 'vue'
import CardItem from '@/components/CardItem.vue'
import { useItensStore } from '@/stores/itens'
import { useUsuarioStore } from '@/stores/usuario'
import { useFavoritosStore } from '@/stores/favoritos'

const itensStore = useItensStore()
const usuarioStore = useUsuarioStore()
const favoritosStore = useFavoritosStore()

const destaques = computed(() => itensStore.itens.slice(0, 3))
</script>

<template>
  <article>
    

    <h3 class="titulo-pagina">Destaques</h3>
    <section class="lista-cards">
      <CardItem
        v-for="item in destaques"
        :key="item.id"
        :titulo="item.nome"
        :descricao="item.descricao"
        :preco="item.preco"
        :imagem="item.imagem"
        :mostrar-acoes="false"
      />
    </section>
  </article>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 16px;
  margin-bottom: 32px;
  text-align: center;
  border-bottom: 1px solid var(--marrom);
}
</style>
