const lista = document.getElementById("lista");

function ver(i) {
  const c = CLASES[i];
  document.getElementById("titulo").textContent = `${c.titulo} · ${c.curso}`;
  document.getElementById("video").innerHTML = c.youtube
    ? `<iframe src="https://www.youtube.com/embed/${c.youtube}" title="${c.titulo}" allowfullscreen></iframe>`
    : "Video pendiente";
  lista.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
}

lista.innerHTML = CLASES.map(c =>
  `<li><button type="button"><strong>${c.titulo}</strong><span>${c.curso}</span></button></li>`).join("");
lista.querySelectorAll("button").forEach((b, i) => b.onclick = () => ver(i));
ver(0);
