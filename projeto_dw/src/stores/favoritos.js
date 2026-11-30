import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { lerStorage, gravarStorage } from '@/utils/storage'

const CHAVE_STORAGE = 'op_favoritos'

export const useFavoritosStore = defineStore('favoritos', () => {
  const favoritos = ref(lerStorage(CHAVE_STORAGE, []))

  watch(favoritos, (novos) => gravarStorage(CHAVE_STORAGE, novos), { deep: true })

  const total = computed(() => favoritos.value.length)

  function ehFavorito(id) {
    return favoritos.value.includes(id)
  }

  function alternarFavorito(id) {
    if (ehFavorito(id)) {
      favoritos.value = favoritos.value.filter((f) => f !== id)
    } else {
      favoritos.value.push(id)
    }
  }

  return { favoritos, total, ehFavorito, alternarFavorito }
})