// Cabecera y pie comunes: se editan solo aquí y cambian en todas las páginas.
const raiz = document.body.dataset.raiz || "";
const SECCIONES = [["aprender","Aprender"], ["proyectos","Proyectos"], ["componentes","Componentes"], ["herramientas","Herramientas"], ["comunidad","Comunidad"], ["vip","VIP"]];

const cabecera = document.getElementById("cabecera");
cabecera.innerHTML =
  `<a class="logo" href="${raiz}index.html">NodoHub<small>Eléctrica y Electrónica</small></a>` +
  '<button type="button" class="menu-boton" aria-label="Abrir o cerrar el menú" aria-expanded="false" aria-controls="menu">☰</button>' +
  '<nav id="menu">' +
  SECCIONES.map(([carpeta, nombre]) => {
    const actual = location.pathname.includes(`/${carpeta}/`) ? ' aria-current="page"' : "";
    return `<a href="${raiz}${carpeta}/index.html"${actual}>${nombre}</a>`;
  }).join("") +
  `<a class="ingresar" href="${raiz}cuenta/index.html">Ingresar</a></nav>`;

const botonMenu = cabecera.querySelector(".menu-boton");
botonMenu.onclick = () =>
  botonMenu.setAttribute("aria-expanded", cabecera.querySelector("nav").classList.toggle("abierto"));

document.getElementById("pie").textContent = `© ${new Date().getFullYear()} NodoHub · Para ingenieros eléctricos y electrónicos`;
