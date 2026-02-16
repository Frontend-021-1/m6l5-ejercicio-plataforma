import HomeView from '@/views/HomeView.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/inicio',
      redirect: '/',
    },
    {
      path: '/catalog',
      name: 'Catalog',
      component: () => import('@/views/CatalogView.vue'),
      meta: {
        transition: 'slide-left',
      },
    },
    {
      path: '/product/:id',
      name: 'Product',
      props: true, // se le pasará al componente ↓ el parametro dinamico (id) como una prop
      component: () => import('@/views/ProductView.vue'),
    },
    {
      path: '/about',
      alias: '/acerca',
      name: 'About',
      component: () => import('@/views/AboutView.vue'),
    },
  ],
});

export default router;
