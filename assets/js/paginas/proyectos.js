const lista = document.getElementById("lista");
const NIVELES = ["Básico", "Intermedio", "Avanzado"];
const elegido = { area: "Todas", nivel: "Todos" };

function mostrar() {
  const hallados = PROYECTOS
    .filter(p => (elegido.area === "Todas" || p.area === elegido.area) && (elegido.nivel === "Todos" || p.nivel === elegido.nivel))
    .sort((a, b) => NIVELES.indexOf(a.nivel) - NIVELES.indexOf(b.nivel));
  lista.innerHTML = hallados.map(p =>
    `<a class="tarjeta" href="ver.html#${p.id}"><strong>${p.area} · ${p.nivel}</strong><h3>${p.titulo} →</h3><p>${p.resumen}</p></a>`).join("");
}

function grupo(id, clave, opciones) {
  const caja = document.getElementById(id);
  opciones.forEach((texto, k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.setAttribute("aria-pressed", k === 0);
    b.onclick = () => {
      elegido[clave] = texto;
      [...caja.children].forEach(x => x.setAttribute("aria-pressed", x === b));
      mostrar();
    };
    caja.appendChild(b);
  });
}
grupo("areas", "area", ["Todas", "Eléctrica", "Electrónica"]);
grupo("filtros", "nivel", ["Todos", ...NIVELES]);
mostrar();
