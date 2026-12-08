document.getElementById("destacado").innerHTML =
  `<strong>DESTACADO</strong><h1>${DESTACADO.titulo}</h1><p>${DESTACADO.resumen}</p>`;
document.getElementById("novedades").innerHTML = NOVEDADES
  .map(n => `<div class="noticia"><strong>${n.titulo}</strong><span>${n.fecha}</span></div>`).join("");
