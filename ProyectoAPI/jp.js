
// Constante base de la API
const BASE = "https://jsonplaceholder.typicode.com";

// Referencias al DOM
const listEl = document.getElementById("list");
const detailEl = document.getElementById("detail");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const createBtn = document.getElementById("create");
const searchInput = document.getElementById("search");
const template = document.getElementById("post-template");

let posts = [];

// GET todos los posts (limit 10)
async function getPosts() {
  const res = await fetch(`${BASE}/posts?_limit=10`);

  if (!res.ok) {
    throw new Error("Error al obtener los posts");
  }

  return await res.json();
}

// GET un post por id
async function getPost(id) {
  const res = await fetch(`${BASE}/posts/${id}`);

  if (!res.ok) {
    throw new Error("Error al obtener el post");
  }

  return await res.json();
}

// GET comentarios de un post
async function getComments(postId) {
  const res = await fetch(`${BASE}/comments?postId=${postId}`);

  if (!res.ok) {
    throw new Error("Error al obtener los comentarios");
  }

  return await res.json();
}

// POST crear post
async function createPost(title, body) {
  const res = await fetch(`${BASE}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      body: body,
      userId: 1
    })
  });

  if (!res.ok) {
    throw new Error("Error al crear el post");
  }

  return await res.json();
}

// DELETE eliminar post
async function deletePost(id) {
  const res = await fetch(`${BASE}/posts/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Error al eliminar el post");
  }

  return true;
}

// Evitar introducir HTML directamente
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// Renderizar posts usando el template
function renderPosts(list) {
  listEl.innerHTML = "";

  if (list.length === 0) {
    listEl.textContent = "Sin resultados";
    return;
  }

  list.forEach(post => {
    // Clonar template
    const clone = template.content.cloneNode(true);

    // Obtener elementos de la tarjeta
    const titleEl = clone.querySelector(".post-title");
    const bodyEl = clone.querySelector(".post-body");

    // Rellenar contenido
    titleEl.textContent = post.title;
    bodyEl.textContent = post.body;

    // Botón Ver detalle
    const buttons = clone.querySelectorAll("button");

    const detailBtn = Array.from(buttons).find(btn =>
      btn.textContent.toLowerCase().includes("ver detalle")
    );

    const deleteBtn = Array.from(buttons).find(btn =>
      btn.textContent.toLowerCase().includes("eliminar")
    );

    if (detailBtn) {
      detailBtn.addEventListener("click", async () => {
        try {
          const postDetail = await getPost(post.id);
          const comments = await getComments(post.id);

          detailEl.innerHTML = `
            <h2>${escapeHtml(postDetail.title)}</h2>
            <p>${escapeHtml(postDetail.body)}</p>
            <h3>Comentarios</h3>
            ${
              comments.length > 0
                ? comments.map(comment => `
                    <div class="comment">
                      <h4>${escapeHtml(comment.name)}</h4>
                      <p>${escapeHtml(comment.body)}</p>
                      <small>${escapeHtml(comment.email)}</small>
                    </div>
                  `).join("")
                : "<p>Sin comentarios</p>"
            }
          `;
        } catch (error) {
          detailEl.textContent = "Error al cargar el detalle";
          console.error(error);
        }
      });
    }

    // Botón Eliminar
    if (deleteBtn) {
      deleteBtn.addEventListener("click", async () => {
        try {
          await deletePost(post.id);

          posts = posts.filter(p => p.id !== post.id);

          applyFilter();

          detailEl.innerHTML = "";
        } catch (error) {
          alert("No se pudo eliminar el post");
          console.error(error);
        }
      });
    }

    // Añadir tarjeta al contenedor
    listEl.appendChild(clone);
  });
}

// Filtrar posts por título
function applyFilter() {
  const search = searchInput.value.toLowerCase().trim();

  const filtered = posts.filter(post =>
    post.title.toLowerCase().includes(search)
  );

  renderPosts(filtered);
}

// Evento del buscador
searchInput.addEventListener("input", applyFilter);

// Evento crear post
createBtn.addEventListener("click", async () => {
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();

  if (!title || !body) {
    alert("Debes introducir un título y un cuerpo");
    return;
  }

  try {
    const newPost = await createPost(title, body);

    // Añadir al principio de la lista
    posts.unshift(newPost);

    // Actualizar renderizado
    applyFilter();

    // Limpiar formulario
    titleInput.value = "";
    bodyInput.value = "";

  } catch (error) {
    alert("Error al crear el post");
    console.error(error);
  }
});

// Carga inicial
(async () => {
  try {
    posts = await getPosts();

    applyFilter();

  } catch (error) {
    console.error(error);
    listEl.textContent = "Error al cargar los posts";
  }
})();
