<script setup>

const props = defineProps({
  title: String,
  subtitle: String,
  showActions: {
    type: Boolean,
    default: true
  }
})
</script>

<template>
  <div class="py-5 px-4 my-4 border rounded-4 shadow-sm">
    <div class="row justify-content-center align-items-center">
      <div class="col-md-6 text-center">
        <h1 class="display-1">{{ title }}</h1>
        <div class="my-5">
          <p class="lead">{{ subtitle }}</p>
          <div class="d-flex justify-content-center gap-2 my-5" v-if="showActions">
            <RouterLink class="btn btn-outline-secondary btn-lg" :to="{ name: 'Home' }">Volver al inicio</RouterLink>
            <RouterLink class="btn btn-outline-secondary btn-lg" :to="{ name: 'Catalog' }">Ver Catálogo</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>