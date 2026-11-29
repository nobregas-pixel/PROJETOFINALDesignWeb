import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogoView from '../views/CatalogoView.vue'
import CarrinhoView from '../views/CarrinhoView.vue'
import CadastroView from '../views/CadastroView.vue'
import SobreView from '../views/SobreView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/catalogo', component: CatalogoView },
    { path: '/carrinho', component: CarrinhoView },
    { path: '/cadastro', component: CadastroView },
    { path: '/sobre', component: SobreView },
  ],
})