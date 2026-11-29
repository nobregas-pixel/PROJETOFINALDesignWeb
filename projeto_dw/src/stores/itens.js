import { defineStore } from 'pinia'

export const useItensStore = defineStore('itens', {
    state: () => ({
        lista: [
            {id: 1, nome: 'Moletom Boxy Hoodie Zip Instinto', preco: 299.9, imagem: 'images/itens/moletom1.webp', categoria: 'moletons' },
            {id: 2, nome: 'Moletom Boxy Hoodie Zip Espiral', preco: 299.9, imagem: 'images/itens/moletom2.webp', categoria: 'moletons' },
        ]
    })
})