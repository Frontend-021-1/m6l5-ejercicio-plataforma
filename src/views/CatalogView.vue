<script setup>

const productos = [
  {
    id: 1,
    name: 'Tablet',
    price: 24000,
    description: 'Una tablet',
  },
  {
    id: 2,
    name: 'Laptop',
    price: 54000,
    description: 'Un laptop'
  },
  {
    id: 3,
    name: 'Desktop',
    price: 64000,
    description: 'Un computador de escritorio'
  }
]
</script>

<template>
  <div class="py-5 px-4 my-4 border rounded-4 shadow-sm">
    <h1 class="text-center mb-4 display-4">Catálogo de productos</h1>

    <div class="row justify-content-center">
      <div class="col-md-4" v-for="producto in productos" :key="producto.id">
        <div class="card h-100 text-center">
          <div class="card-header">
            <h2 class="card-title">{{ producto.name }}</h2>
          </div>
          <div class="card-body">
            <h3>${{ producto.price }}</h3>
            <p class="lead">{{ producto.description }}</p>
          </div>
          <div class="card-footer bg-transparent">
            <RouterLink :to="{ name: 'Product', params: { id: producto.id } }" class="btn btn-outline-primary btn-sm">
              Ver más
            </RouterLink>

          </div>
        </div>
      </div>
    </div>
    <RouterLink class="d-block text-center mt-3" :to="{ name: 'Home' }">← Volver al inicio</RouterLink>
  </div>
</template>

<style scoped></style>