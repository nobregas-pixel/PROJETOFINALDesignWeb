<script setup>
import { formatarPreco } from '@/utils/formatarPreco'

// carrega todos os .webp da pasta de uma vez
const arquivos = require.context('../assets/images/itens', false, /\.webp$/)

function pegarImagem(nome) {
  try {
    return arquivos(`./${nome}.webp`)
  } catch (erro) {
    return ''
  }
}

defineProps({
  titulo: { type: String, required: true },
  descricao: { type: String, default: '' },
  preco: { type: Number, default: 0 },
  imagem: { type: String, default: '' },
  favorito: { type: Boolean, default: false },
  mostrarAcoes: { type: Boolean, default: true }
})

defineEmits(['favoritar', 'adicionar'])
</script>

<template>
  <div class="card">
    <img v-if="pegarImagem(imagem)" :src="pegarImagem(imagem)" :alt="titulo" />
    
    <div class="corpo">
      <h3>{{ titulo }}</h3>
      <p v-if="descricao" class="descricao">{{ descricao }}</p>
      <p class="preco">{{ formatarPreco(preco) }}</p>

      <div v-if="mostrarAcoes" class="acoes">
        <button class="botao" @click="$emit('favoritar')">
          {{ favorito ? '★ Favorito' : '☆ Favoritar' }}
        </button>
        <button class="botao" @click="$emit('adicionar')">Adicionar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 260px;
  display: flex;
  flex-direction: column;
  background: var(--menospreto);
  color: var(--claro);
  border: 1px solid var(--ambar);
  border-radius: var(--raio);
  overflow: hidden;
}

img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.corpo {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
}

h3 {
  font-size: 1.1rem;
}

.descricao {
  flex: 1;
  font-size: 0.9rem;
}

.preco {
  font-weight: bold;
}

.acoes {
  display: flex;
  gap: 8px;
}

.acoes .botao {
  flex: 1;
  padding: 6px 8px;
  font-size: 0.85rem;
  background: var(--ambar);
  color: var(--preto);
  border: 1px solid var(--ambar);
  border-radius: var(--raio);
}
</style>
