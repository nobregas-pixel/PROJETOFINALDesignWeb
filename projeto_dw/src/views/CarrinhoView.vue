<script setup>
import { useCarrinhoStore } from '@/stores/carrinho'
import { formatarPreco } from '@/utils/formatarPreco'
import carrinho from '../assets/images/carrinho1.png'

const carrinhoStore = useCarrinhoStore()
</script>

<template>
  <article>
    <section v-if="!carrinhoStore.linhas.length" id="carrinho">

      <img id="carrinh" :src="carrinho" alt="carrinho de compras" />
    </section>

    <p v-if="!carrinhoStore.linhas.length" class="mensagem-vazia">
      Seu carrinho está vazio. <br> <br> <RouterLink id="vercatalogo" to="/catalogo">Ver catálogo</RouterLink>
    </p>

    <template v-else>
      <ul class="linhas">
        <li v-for="linha in carrinhoStore.linhas" :key="linha.id">
          <span class="nome">{{ linha.nome }}</span>
          <span>{{ formatarPreco(linha.preco) }}</span>

          <div class="quantidade">
            <button id="maisemenos" class="botao" @click="carrinhoStore.diminuir(linha.id)">-</button>
            <span>{{ linha.quantidade }}</span>
            <button id="maisemenos" class="botao" @click="carrinhoStore.adicionar(linha.id)">+</button>
          </div>

          
        </li>
      </ul>

      <p class="total">Total: {{ formatarPreco(carrinhoStore.valorTotal) }}</p>
      <button class="botao" @click="carrinhoStore.limpar()">Esvaziar carrinho</button>
    </template>
  </article>
</template>

<style scoped>
.linhas li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--marrom);
}

.nome {
  flex: 1;
  min-width: 160px;
  color: var(--marrom);
}

.quantidade {
  display: flex;
  align-items: center;
  gap: 8px;
}

.total {
  margin: 20px 0;
  font-size: 1.2rem;
  font-weight: bold;
  text-align: right;
}
#vercatalogo{
  border: 1px solid var(--ambar);
  text-decoration: none;
  color: var(--preto);
  padding: 5px;
  background-color: var(--ambar);
  border-radius: 0.3rem;
}
#carrinh{
  width: 100px;
  
}
section{
  display: flex;
  justify-content: center;
  margin-right: 1.5rem;
}
#maisemenos{
  background-color: var(--marrom);
}
</style>
