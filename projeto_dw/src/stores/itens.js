import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { lerStorage, gravarStorage } from '@/utils/storage'

const CHAVE_STORAGE = 'op_itens'

const itensIniciais = [
  { id: 1, nome: 'Moletom Sangue - Instinto', descricao: '-', preco: 299.9, imagem: 'moletom1' },
  { id: 2, nome: 'Moletom Morte - Espiral', descricao: '-', preco: 299.9, imagem: 'moletom2' },
  { id: 3, nome: 'Moletom Conhecimento - Gnose', descricao: '-', preco: 299.9, imagem: 'moletom3' },
  { id: 4, nome: 'Moletom Energia - Caos', descricao: '-', preco: 299.9, imagem: 'moletom4' },
  { id: 5, nome: 'Moletom Ordo', descricao: '-', preco: 299.9, imagem: 'moletom5' },
  { id: 6, nome: 'Camiseta Sangue - Instinto', descricao: '-', preco: 99.9, imagem: 'camiseta1' },
  { id: 7, nome: 'Camiseta Morte - Espiral', descricao: '-', preco: 99.9, imagem: 'camiseta2' },
  { id: 8, nome: 'Camiseta Conhecimento - Gnose', descricao: '-', preco: 99.9, imagem: 'camiseta3' },
  { id: 9, nome: 'Camiseta Energia - Caos', descricao: '-', preco: 99.9, imagem: 'camiseta4' },
  { id: 10, nome: 'Camiseta Ordo', descricao: '-', preco: 119.9, imagem: 'camiseta5' },
  { id: 11, nome: 'Moletom Sangue - Instinto II', descricao: '-', preco: 229.9, imagem: 'moletom6' },
  { id: 12, nome: 'Moletom Morte - Espiral II', descricao: '-', preco: 229.9, imagem: 'moletom7' },
  { id: 13, nome: 'Moletom Conhecimento - Gnose II', descricao: '-', preco: 229.9, imagem: 'moletom8' },
  { id: 14, nome: 'Moletom Energia - Caos II', descricao: '-', preco: 229.9, imagem: 'moletom9' },
  { id: 15, nome: 'Camiseta Sangue - Instinto II', descricao: '-', preco: 99.9, imagem: 'camiseta6' },
  { id: 16, nome: 'Camiseta Morte - Espiral II', descricao: '-', preco: 99.9, imagem: 'camiseta7' },
  { id: 17, nome: 'Camiseta Conhecimento - Gnose II', descricao: '-', preco: 99.9, imagem: 'camiseta8' },
  { id: 18, nome: 'Camiseta Energia - Caos II', descricao: '-', preco: 99.9, imagem: 'camiseta9' },
]

export const useItensStore = defineStore('itens', () => {
  const itens = ref(lerStorage(CHAVE_STORAGE, itensIniciais))

  watch(itens, (novos) => gravarStorage(CHAVE_STORAGE, novos), { deep: true })

  function adicionarItem(item) {
    const novoId = itens.value.length ? Math.max(...itens.value.map((i) => i.id)) + 1 : 1
    itens.value.push({ id: novoId, ...item })
  }

  return { itens, adicionarItem }
})