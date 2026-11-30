<script setup>
import logo from '@/assets/logo.png'
import { useCarrinhoStore } from '@/stores/carrinho'

const carrinhoStore = useCarrinhoStore()
</script>

<template>
  <header>
    <RouterLink to="/" class="marca">
      
      <h1>Ordem Paranormal</h1>
    </RouterLink>

    <nav>
      <ul>
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/catalogo">Catálogo</RouterLink></li>
        <li><RouterLink to="/cadastro">Cadastro</RouterLink></li>
        <li><RouterLink to="/sobre">Sobre</RouterLink></li>
        <li>
          <RouterLink to="/carrinho">
            Carrinho <span class="contador">{{ carrinhoStore.quantidadeTotal }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 24px;
  background: var(--menospreto);
  color: var(--claro);
  border-bottom: 2px solid var(--menospreto);
}

.marca {
  display: flex;
  align-items: center;
  gap: 12px;
}

.marca img {
  height: 48px;
}

h1 {
  font-size: 1.3rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

nav a {
  display: block;
  padding: 6px 12px;
  border-radius: var(--raio);
}

nav a:hover {
  background: var(--preto);
}

nav a.router-link-exact-active {
  background: var(--ambar);
  color: var(--preto);
}

.contador {
  display: inline-block;
  min-width: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background: var(--preto);
  color: var(--ambar);
  text-align: center;
  font-size: 0.85rem;
}
</style>
