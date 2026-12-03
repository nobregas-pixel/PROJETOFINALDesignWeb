import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { lerStorage, gravarStorage } from '@/utils/storage'

const CHAVE_STORAGE = 'op_usuario'
const CONTA_VAZIA = { nome: '', email: '', senha: '', tamanho: 'M' }

export const useUsuarioStore = defineStore('usuario', () => {
  
  const usuario = ref({ ...CONTA_VAZIA, ...lerStorage(CHAVE_STORAGE, CONTA_VAZIA) })

  watch(usuario, (novo) => gravarStorage(CHAVE_STORAGE, novo), { deep: true })

  
  const logado = computed(() => usuario.value.nome !== '')

  
  function salvarUsuario(dados) {
    usuario.value = { ...dados }
  }

  function sair() {
    usuario.value = { ...CONTA_VAZIA }
  }

  return { usuario, logado, salvarUsuario, sair }
})