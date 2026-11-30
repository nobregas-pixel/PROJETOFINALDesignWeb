import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useItensStore } from '@/stores/itens'
import { lerStorage, gravarStorage } from '@/utils/storage'

const CHAVE_STORAGE = 'op_carrinho'

export const useCarrinhoStore = defineStore('carrinho', () => {
  const itensStore = useItensStore()

  const produtos = ref(lerStorage(CHAVE_STORAGE, []))

  watch(produtos, (novos) => gravarStorage(CHAVE_STORAGE, novos), { deep: true })

  const linhas = computed(() =>
    produtos.value
      .map((p) => {
        const item = itensStore.itens.find((i) => i.id === p.id)
        return item ? { ...item, quantidade: p.quantidade } : null
      })
      .filter(Boolean)
  )

  const quantidadeTotal = computed(() =>
    produtos.value.reduce((soma, p) => soma + p.quantidade, 0)
  )

  const valorTotal = computed(() =>
    linhas.value.reduce((soma, l) => soma + l.preco * l.quantidade, 0)
  )

  function adicionar(id) {
    const existente = produtos.value.find((p) => p.id === id)
    if (existente) {
      existente.quantidade++
    } else {
      produtos.value.push({ id, quantidade: 1 })
    }
  }

  function diminuir(id) {
    const existente = produtos.value.find((p) => p.id === id)
    if (!existente) return
    existente.quantidade--
    if (existente.quantidade <= 0) remover(id)
  }

  function remover(id) {
    produtos.value = produtos.value.filter((p) => p.id !== id)
  }

  function limpar() {
    produtos.value = []
  }

  return { produtos, linhas, quantidadeTotal, valorTotal, adicionar, diminuir, remover, limpar }
})