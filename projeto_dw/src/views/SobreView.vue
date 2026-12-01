<script setup>
  import sobreimg from '../assets/sobreimg1.jpg'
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
    <footer>
      <p>sac@ordostudios.com.br</p>
      <p>(11) 93624-7478</p>
      <p>De segunda a sexta-feira, das 9h às 18h (horário de Brasília), exceto feriados nacionais.</p>

    </footer>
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

footer {
  background-color: var(--menospreto);
  padding: 1.5rem;
  margin-top: 2rem;
  width: 100vw;
  margin-left: calc(50% - 50vw);
}

footer p {
  color: var(--claro);
}
.imgsobre{
  max-width: 100%;
  margin-bottom: 2rem;
}
</style>
