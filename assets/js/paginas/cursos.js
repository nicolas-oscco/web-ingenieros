const lista = document.getElementById("lista");
const filtros = document.getElementById("filtros");
const ciclos = [...new Set(CURSOS.map(c => c.ciclo))];

function mostrar(ciclo) {
  lista.innerHTML = CURSOS.filter(c => !ciclo || c.ciclo === ciclo).map(c => c.carpeta
    ? `<a class="tarjeta" href="${c.carpeta}/index.html"><h3>${c.nombre} →</h3><p>Ciclo ${c.ciclo}</p></a>`
    : `<div class="tarjeta"><h3>${c.nombre}</h3><p>Ciclo ${c.ciclo} · Próximamente</p></div>`).join("");
  [...filtros.children].forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.ciclo) === ciclo));
}

[0, ...ciclos].forEach(ciclo => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.ciclo = ciclo;
  b.textContent = ciclo ? `Ciclo ${ciclo}` : "Todos";
  b.onclick = () => mostrar(ciclo);
  filtros.appendChild(b);
});
mostrar(0);
