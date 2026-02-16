# l5-mini-spa-ejercicio-plataforma

Ejercicio de aprendizaje para poner en práctica el uso de Vue Router a través de la creación de una pequeña SPA.

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

## Características del proyecto

### Rutas

- Home: ruta estática: `/`, recibe una redirección desde `/inicio`
- Catalog: ruta estática con una lista de productos: `/catalog`
- About: ruta estática: `/about`, tiene un alias `/acerca`
- Product: ruta dinámica, recibe un `id` como prop (configurado desde Vue Router)

### Requerimientos del proyecto

1. [x] Home (/): texto de bienvenida.
2. [x] Catalog (/catalog): lista 3 productos (id y nombre). Cada producto debe enlazar a su detalle usando <router-link>.
3. [x] Product (/product/:id): muestra el id recibido como prop.

### Requerimientos adicionales

- [x] Ruta dinámica: /product/:id debe declarar props: true para recibir el id
      como prop (no vía $route).
- [x] Redirección: /inicio → /.
- [x] Alias (opcional): una vista About accesible como /about y /acerca.
- [x] Navegación mínima en pantalla: un menú con <router-link> a Home, Catalog (y About, si implementas alias).

## Tecnologías usadas

- Vue 3.5 + Vue Router 5.
- Router configurado con createRouter + createWebHistory().
- Single File Components (App.vue, views/\*.vue).
- Uso de <router-link> y <router-view>.
