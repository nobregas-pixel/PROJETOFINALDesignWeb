<script setup>
  import sobreimg from '../assets/images/sobreimg1.jpg'
</script>

<template>
  <div class="pagina">
    <article>
      <div class="imagemsobre">
        <RouterLink id="imagesobre" to="/catalogo"><img class="imgsobre" :src="sobreimg" alt=""></RouterLink>
      </div>
      <h2 class="titulo-pagina">Sobre</h2>

      <section class="texto">
        <p>
          A ORDO é uma marca independente sobre conexão e união através de símbolos e identidade.
          Cada coleção representa um novo capítulo, uma nova maneira de explorar os mistérios da nossa realidade e representar a sua própria personalidade através do que vestem.
        </p>
        <p>
          Com atenção aos materiais, à construção e aos detalhes de cada lançamento, nós criamos para aqueles que se identificam como parte de nós, e entendem que nas diferentes formas de expressão, há algo que nos conecta.
        </p>
      </section>
    </article>
    
  </div>
</template>

<style scoped>
.texto {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--menospreto);
}
.pagina {
  flex: 1;
  display: flex;
  flex-direction: column;
}

article {
  flex: 1;
}

</style>
