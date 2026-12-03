# Entregable — JSONPlaceholder (CRUD con fetch)

## Qué tienes que hacer

Partes de dos archivos en blanco: `jp.html` y `jp.js`. Tu trabajo es completar el código para que la app funcione.

### `jp.html`
- Ya tienes el CSS y la estructura. No lo toques.
- Hay un `<template id="post-template">` con la tarjeta de un post. **Úsalo**: en JS clónalo con `cloneNode(true)` para cada post en vez de construir HTML a mano.

### `jp.js`
Completa las funciones marcadas con `TODO`:

1. **`getPosts()`** — GET a `/posts?_limit=10`. Comprueba `res.ok` y devuelve el JSON.
2. **`getPost(id)`** — GET a `/posts/${id}`.
3. **`getComments(postId)`** — GET a `/comments?postId=${postId}`.
4. **`createPost(title, body)`** — POST con `method`, `headers` y `body` JSON.
5. **`deletePost(id)`** — DELETE.
6. **`renderPosts(list)`** — limpia `listEl`, muestra "Sin resultados" si vacío, y por cada post clona el template, rellena `.post-title` y `.post-body`, engancha los botones "Ver detalle" y "Eliminar", y añade la card al contenedor.
7. **`applyFilter()`** — filtra `posts` por título según el buscador y llama a `renderPosts`.
8. Eventos y carga inicial: engancha el input del buscador, el botón crear y la carga inicial con `try/catch`.

### Detalle obligatorio
Al pulsar "Ver detalle" de un post, muestra su título, cuerpo y **sus comentarios** (obtenidos con `getComments`).

## Ampliación (retos extra)

1. **Paginación:** botones Anterior/Siguiente usando `_page` y `_limit`.
   - URL: `${BASE}/posts?_page=${page}&_limit=${limit}`. Variables `page` y `limit` (10). Deshabilitar "Anterior" si `page === 1`; "Siguiente" si la respuesta devuelve menos de `limit`.

2. **Ordenación:** por título o id con `_sort` y `_order`.
   - Añadir `_sort=title&_order=asc` (o desc). Select con opciones; reconstruir URL y recargar.

3. **Edición:** PUT/PATCH de un post y actualizar la card.
   - Botón "Editar" que rellena el formulario; al enviar `fetch` con `method: "PUT"`/`"PATCH"`; actualizar `posts` y re-renderizar.

4. **Estados:** skeleton loaders, manejo de errores y botón reintentar.
   - Spinner mientras carga; `try/catch`; mensaje de error + botón "Reintentar"; flag `loading` para deshabilitar botones.

5. **Cancelación:** `AbortController` al buscar rápido.
   - `const controller = new AbortController();` con `signal` en el fetch; abortar la anterior al lanzar nueva; ignorar `AbortError`.

6. **Caché:** `Map` por URL para no repetir peticiones.
   - `const cache = new Map();`; comprobar antes de fetch; guardar tras respuesta; invalidar al crear/editar/eliminar.
