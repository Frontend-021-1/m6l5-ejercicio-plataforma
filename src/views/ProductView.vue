<script setup>
import Header from '@/components/Header.vue';


defineProps({
  id: String
})
</script>

<template>
  <Header :title="`Producto con id: ${id}`" subtitle="Es un muy buen producto" />
</template>

<style scoped></style>