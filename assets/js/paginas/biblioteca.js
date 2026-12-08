const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");
const limpiar = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function mostrar() {
  const q = limpiar(buscar.value);
  const hallados = LIBROS.filter(l => limpiar(l.titulo + " " + l.curso).includes(q));
  lista.innerHTML = hallados.map(l => `<li><strong>${l.titulo}</strong><span>${l.curso} · ` +
    (l.archivo ? `<a href="../../assets/pdf/${l.archivo}" target="_blank">Abrir PDF</a>` : "PDF pendiente") +
    `</span></li>`).join("") || "<li>No se encontró nada.</li>";
}
buscar.addEventListener("input", mostrar);
mostrar();
