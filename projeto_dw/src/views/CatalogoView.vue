<script setup>
import { ref, computed } from 'vue'
import CardItem from '@/components/CardItem.vue'
import { useItensStore } from '@/stores/itens'
import { useFavoritosStore } from '@/stores/favoritos'
import { useCarrinhoStore } from '@/stores/carrinho'

const itensStore = useItensStore()
const favoritosStore = useFavoritosStore()
const carrinhoStore = useCarrinhoStore()

const filtro = ref('todos')
const ordem = ref('padrao')

const opcoesFiltro = [
  { valor: 'todos', texto: 'Todos os itens' },
  { valor: 'favoritos', texto: '★ Só favoritos' }
]

const opcoesOrdem = [
  { valor: 'padrao', texto: 'Padrão' },
  { valor: 'menor', texto: 'Menor preço' },
  { valor: 'maior', texto: 'Maior preço' },
  { valor: 'nome', texto: 'Nome (A-Z)' }
]

const itensExibidos = computed(() => {
  // [...] faz uma cópia, para o sort não mudar a lista original da store
  const lista =
    filtro.value === 'favoritos'
      ? itensStore.itens.filter((item) => favoritosStore.ehFavorito(item.id))
      : [...itensStore.itens]

  if (ordem.value === 'menor') lista.sort((a, b) => a.preco - b.preco)
  else if (ordem.value === 'maior') lista.sort((a, b) => b.preco - a.preco)
  else if (ordem.value === 'nome') lista.sort((a, b) => a.nome.localeCompare(b.nome))

  return lista
})
</script>

<template>
  <article>
    

    <div class="barra">
      <div class="filtros">
        <button class="botao" type="button">Filtros ▾</button>

        <div class="menu">
          <p class="menu-titulo">Mostrar</p>
          <button
            v-for="opcao in opcoesFiltro"
            :key="opcao.valor"
            type="button"
            :class="{ ativo: filtro === opcao.valor }"
            @click="filtro = opcao.valor"
          >
            {{ opcao.texto }}
          </button>

          <p class="menu-titulo">Ordenar por</p>
          <button
            v-for="opcao in opcoesOrdem"
            :key="opcao.valor"
            type="button"
            :class="{ ativo: ordem === opcao.valor }"
            @click="ordem = opcao.valor"
          >
            {{ opcao.texto }}
          </button>
        </div>
      </div>
    </div>

    <p v-if="!itensExibidos.length" class="mensagem-vazia">Nenhum item para mostrar.</p>

    <section class="lista-cards">
      <CardItem
        v-for="item in itensExibidos"
        :key="item.id"
        :titulo="item.nome"
        :descricao="item.descricao"
        :preco="item.preco"
        :imagem="item.imagem"
        :favorito="favoritosStore.ehFavorito(item.id)"
        @favoritar="favoritosStore.alternarFavorito(item.id)"
        @adicionar="carrinhoStore.adicionar(item.id)"
      />
    </section>
  </article>
</template>

<style scoped>
.barra {
  display: flex;
  justify-content: left;
  margin-bottom: 24px;
}

.filtros {
  position: relative;
  
}

.menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  min-width: 220px;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background: var(--preto);
  border: 1px solid var(--ambar);
  border-radius: var(--raio);
}

/* abre ao passar o mouse ou quando o botão recebe foco (toque no celular) */
.filtros:hover .menu,
.filtros:focus-within .menu {
  display: flex;
}

.menu-titulo {
  margin-top: 4px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.menu button {
  padding: 8px 12px;
  border: none;
  border-radius: var(--raio);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.menu button:hover {
  background: var(--marrom);
  color: var(--claro);
}

.menu button.ativo {
  background: var(--ambar);
  color: var(--preto);
}

</style>