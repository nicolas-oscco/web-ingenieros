const id = location.hash.slice(1);
const p = PROYECTOS.find(x => x.id === id);
const escapar = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

document.getElementById("proyecto").innerHTML = !p ? "<h1>Proyecto no encontrado</h1>" :
  `<strong>${p.area} · ${p.nivel}</strong><h1>${p.titulo}</h1><p>${p.resumen}</p>` +
  (p.foto ? `<img class="foto" src="../assets/img/proyectos/${p.foto}" alt="${p.titulo}">` : "") +
  `
   <p class="aviso">Arma este proyecto solo con bajo voltaje. Nunca lo conectes al tomacorriente.</p>
   <h2>Materiales</h2><div class="rejilla">` +
  p.materiales.map(m => `<figure><img src="../assets/img/componentes/${m.imagen}" alt="${m.nombre}"><figcaption>${m.nombre}</figcaption></figure>`).join("") +
  `</div><h2>Cómo funciona</h2><p>${p.funciona}</p>
   <h2>Guía paso a paso</h2><ol>${p.pasos.map(x => `<li>${x}</li>`).join("")}</ol>` +
  (p.calculadora ? `<p><a class="boton enlace" href="../herramientas/calculadoras.html#${p.calculadora}">Calcular la resistencia para tu LED →</a></p>` : "") +
  (p.youtube ? `<h2>Video</h2><div class="video"><iframe src="https://www.youtube.com/embed/${p.youtube}" title="${p.titulo}" allowfullscreen></iframe></div>` : "") +
  (p.codigo ? `<h2>Código</h2><pre><code>${escapar(p.codigo)}</code></pre>` : "");
