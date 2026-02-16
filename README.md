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

### Requerimientos técnicos
