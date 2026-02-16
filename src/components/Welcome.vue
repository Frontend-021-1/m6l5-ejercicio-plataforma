<script setup>

</script>

<template>
  <div class="py-5 px-4 my-4 border rounded-4 shadow-sm">
    <div class="row row-cols-1 row-cols-md-2 justify-content-center align-items-center">
      <div class="col text-center">
        <h1 class="display-1">Bienvenido a Mini SPA</h1>
        <div class="my-5">
          <p class="lead">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta temporibus laboriosam laborum!
            Illum, repudiandae dolore?</p>
          <div class="d-flex justify-content-center gap-2 my-5">
            <RouterLink class="btn btn-outline-secondary btn-lg" :to="{ name: 'Catalog' }">Ver Catálogo</RouterLink>
            <RouterLink class="btn btn-outline-secondary btn-lg" :to="{ name: 'About' }">Sobre Nosotros</RouterLink>
          </div>
        </div>
      </div>
      <div class="col">
        <img src="https://picsum.photos/seed/picsum/1920/1080?grayscale" class="img-fluid rounded-4" alt="">
      </div>
    </div>
  </div>
</template>

<style scoped></style>