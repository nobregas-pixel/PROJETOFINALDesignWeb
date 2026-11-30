<script setup>
import { ref } from 'vue'
import { useUsuarioStore } from '@/stores/usuario'

const usuarioStore = useUsuarioStore()

const nome = ref(usuarioStore.usuario.nome)
const email = ref(usuarioStore.usuario.email)
const senha = ref(usuarioStore.usuario.senha)
const tamanho = ref(usuarioStore.usuario.tamanho)
const mensagem = ref('')

function cadastrar() {
  if (!nome.value.trim() || !email.value.includes('@') || senha.value.length < 6) {
    mensagem.value = 'Informe o nome, um e-mail válido e uma senha com 6 ou mais caracteres.'
    return
  }

  usuarioStore.salvarUsuario({
    nome: nome.value.trim(),
    email: email.value.trim(),
    senha: senha.value,
    tamanho: tamanho.value
  })
  mensagem.value = 'Conta salva!'
}

function sairDaConta() {
  usuarioStore.sair()
  nome.value = ''
  email.value = ''
  senha.value = ''
  tamanho.value = 'M'
  mensagem.value = 'Você saiu da conta.'
}
</script>

<template>
  <form @submit.prevent="cadastrar">
    <div class="campo">
      <label for="nome-conta">Nome</label>
      <input id="nome-conta" v-model="nome" type="text" />
    </div>

    <div class="campo">
      <label for="email-conta">E-mail</label>
      <input id="email-conta" v-model="email" type="email" />
    </div>

    <div class="campo">
      <label for="senha-conta">Senha</label>
      <input id="senha-conta" v-model="senha" type="password" />
    </div>

    <div class="campo">
      <label for="tamanho-conta">Tamanho preferido</label>
      <select id="tamanho-conta" v-model="tamanho">
        <option>P</option>
        <option>M</option>
        <option>G</option>
        <option>GG</option>
      </select>
    </div>

    <!-- <button id="atualizarecriar" class="botao" type="submit">
      {{ usuarioStore.logado ? 'Atualizar conta' : 'Criar conta' }}
    </button> -->
    <button v-if="usuarioStore.logado" id="atualizar" class="botao" type="submit">Atualizar conta</button>

    <button v-else id="criar" class="botao" type="submit">Criar conta</button>

    <button v-if="usuarioStore.logado" class="botao" type="button" @click="sairDaConta">Sair da conta</button>
    

    <p v-if="mensagem" class="aviso">{{ mensagem }}</p>
  </form>
</template>

<style>
#atualizar {
  margin-right: 10px;
}
label{
  color: var(--menospreto);
}
button{
  background-color: var(--menospreto);
}
</style>