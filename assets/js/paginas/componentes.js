const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");
const limpiar = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function mostrar() {
  const q = limpiar(buscar.value);
  lista.innerHTML = COMPONENTES.filter(c => limpiar(c.nombre + " " + c.funcion).includes(q)).map(c =>
    `<figure><img src="../assets/img/componentes/${c.imagen}" alt="${c.nombre}"><figcaption><h3>${c.nombre}</h3>
     <p>${c.funcion}</p><p><strong>Ojo:</strong> ${c.ojo}</p></figcaption></figure>`).join("") || "<p>No se encontró nada.</p>";
}
buscar.addEventListener("input", mostrar);
mostrar();
