import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CatalogoView from '@/views/CatalogoView.vue'
import CadastroView from '@/views/CadastroView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import SobreView from '@/views/SobreView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/catalogo', name: 'catalogo', component: CatalogoView },
  { path: '/cadastro', name: 'cadastro', component: CadastroView },
  { path: '/carrinho', name: 'carrinho', component: CarrinhoView },
  { path: '/sobre', name: 'sobre', component: SobreView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router