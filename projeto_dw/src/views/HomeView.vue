<script setup>
import { computed } from 'vue'
import CardItem from '@/components/CardItem.vue'
import { useItensStore } from '@/stores/itens'
import { useUsuarioStore } from '@/stores/usuario'
import { useFavoritosStore } from '@/stores/favoritos'
import menuprincipal from '../assets/images/imagemhome3.jpg'

const itensStore = useItensStore()
const usuarioStore = useUsuarioStore()
const favoritosStore = useFavoritosStore()

const destaques = computed(() => itensStore.itens.slice(0, 4))
</script>

<template>
  <article>
    <div class="imagemmenu">
      <RouterLink id="imagemenu" to="/catalogo"><img class="imgmenu" :src="menuprincipal" alt=""></RouterLink>
    </div>
  
    <div class="titulo-pagina">
      <h3 class="titulo-pagina1">Produtos</h3>
    </div>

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
.titulo-pagina{
  display: flex;
  justify-content: left;
  background-color: var(--menospreto);
  color: var(--claro);
  border-radius: 0 1rem 1rem 0;
  margin: 10px;
  margin-right: 85%;
  margin-left: 0%;
  padding-left: 0.7rem; 
  margin-left: calc(50% - 50vw);
}
.titulo-pagina1{
  display: flex;
  justify-content: left;
 
  color: var(--claro);
  
  margin: 5px;
  margin-right: 85%;
  padding-left: 0.7rem;
}
.imgmenu{
  max-width: 100%;
  max-height: 100%;
}
</style>
