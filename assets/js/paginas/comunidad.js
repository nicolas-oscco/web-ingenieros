// DEMOSTRACIÓN: todo se guarda en este navegador (ver servicios/almacen.js).
const CLAVE = "comunidad-demo";
const zona = document.getElementById("publicaciones");
const formulario = document.getElementById("publicar");
let posts = [];
function guardar() {
  Almacen.guardar(CLAVE, posts);
}

// El texto de los usuarios se inserta con textContent para que no se ejecute como código.
function crear(etiqueta, texto, padre) {
  const el = document.createElement(etiqueta);
  el.textContent = texto;
  padre.appendChild(el);
  return el;
}

function mostrar() {
  zona.innerHTML = "";
  if (!posts.length) crear("p", "Todavía no hay publicaciones.", zona);
  posts.forEach(post => {
    const caja = crear("article", "", zona);
    caja.className = "publicacion";
    crear("h3", post.titulo, caja);
    crear("small", "Por " + post.autor, caja);
    crear("p", post.texto, caja);

    const estrellas = crear("div", "", caja);
    estrellas.className = "estrellas";
    for (let n = 1; n <= 5; n++) {
      const b = crear("button", n <= post.nota ? "★" : "☆", estrellas);
      b.type = "button";
      b.setAttribute("aria-label", `Calificar con ${n} de 5`);
      b.onclick = () => { post.nota = n; guardar(); mostrar(); };
    }
    crear("span", post.nota ? ` Tu nota: ${post.nota}/5` : " Sin calificar", estrellas);

    post.comentarios.forEach(c => crear("p", `${c.autor}: ${c.texto}`, caja).className = "comentario");

    const f = crear("form", "", caja);
    f.className = "responder";
    f.innerHTML = '<input name="autor" aria-label="Tu nombre" placeholder="Tu nombre" required maxlength="40">' +
      '<input name="texto" aria-label="Comentario" placeholder="Escribe un comentario" required maxlength="300">' +
      '<button class="boton">Comentar</button>';
    f.onsubmit = e => {
      e.preventDefault();
      post.comentarios.push(Object.fromEntries(new FormData(f)));
      guardar();
      mostrar();
    };
  });
}

formulario.onsubmit = e => {
  e.preventDefault();
  posts.unshift({ ...Object.fromEntries(new FormData(formulario)), nota: 0, comentarios: [] });
  guardar();
  formulario.reset();
  mostrar();
};
Almacen.leer(CLAVE).then(datos => { posts = datos; mostrar(); });
