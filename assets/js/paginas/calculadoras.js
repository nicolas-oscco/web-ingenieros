const $ = id => document.getElementById(id);
const numero = id => {
  const t = $(id).value.trim().replace(",", ".");
  return t === "" ? null : Number(t);
};
const valido = n => Number.isFinite(n) && n > 0;
const corto = n => Number(n.toPrecision(4)).toLocaleString("es-PE", { maximumFractionDigits: 6 });
const ohmios = r => r >= 1e6 ? `${corto(r / 1e6)} MΩ` : r >= 1e3 ? `${corto(r / 1e3)} kΩ` : `${corto(r)} Ω`;

// ---- Código de colores ----
const COLORES = [["Negro","#000000"], ["Marrón","#7b3f00"], ["Rojo","#d32f2f"], ["Naranja","#f57c00"], ["Amarillo","#fbc02d"],
  ["Verde","#2e7d32"], ["Azul","#1565c0"], ["Violeta","#7b1fa2"], ["Gris","#808080"], ["Blanco","#ffffff"]];
const DORADO = ["Dorado", "#c9a227"], PLATEADO = ["Plateado", "#c0c0c0"];
const digitos = COLORES.map((c, n) => [...c, n]);
const BANDAS = {
  b1: digitos.slice(1),
  b2: digitos,
  b3: [...COLORES.map((c, n) => [...c, 10 ** n]), [...DORADO, 0.1], [...PLATEADO, 0.01]],
  b4: [[...DORADO, 5], [...PLATEADO, 10], [...COLORES[1], 1], [...COLORES[2], 2],
       [...COLORES[5], 0.5], [...COLORES[6], 0.25], [...COLORES[7], 0.1]]
};
const INICIAL = { b1: "Amarillo", b2: "Violeta", b3: "Marrón", b4: "Dorado" };   // 470 Ω ±5 %

Object.entries(BANDAS).forEach(([id, opciones]) => {
  opciones.forEach(([nombre], k) => $(id).add(new Option(nombre, k)));
  $(id).selectedIndex = opciones.findIndex(o => o[0] === INICIAL[id]);
});

function colores() {
  const elegido = Object.keys(BANDAS).map(id => BANDAS[id][$(id).selectedIndex]);
  document.querySelectorAll(".resistor i").forEach((franja, k) => franja.style.background = elegido[k][1]);
  const [a, b, mult, tol] = elegido.map(e => e[2]);
  $("r-colores").textContent = `${ohmios((a * 10 + b) * mult)} ±${corto(tol)} %`;
}

// ---- Ley de Ohm ----
function ohm() {
  let [v, i, r] = ["v", "i", "r"].map(numero);
  const dados = [v, i, r].filter(x => x !== null);
  if (dados.length !== 2) return $("r-ohm").textContent = dados.length > 2 ? "Borra uno de los tres datos." : "Faltan datos.";
  if (!dados.every(valido)) return $("r-ohm").textContent = "Usa números mayores que cero.";
  let texto;
  if (v === null) { v = i * r; texto = `Voltaje: ${corto(v)} V`; }
  else if (i === null) { i = v / r; texto = `Corriente: ${corto(i)} A (${corto(i * 1000)} mA)`; }
  else { r = v / i; texto = `Resistencia: ${ohmios(r)}`; }
  $("r-ohm").textContent = `${texto}\nPotencia: ${corto(v * i)} W`;
}

// ---- Resistencia para LED ----
const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

// Valor comercial igual o inmediatamente superior (así la corriente no sube)
function comercial(r) {
  for (let base = 0.1; ; base *= 10) {
    const hallado = E12.map(x => Number((x * base).toPrecision(2))).find(x => x >= r - 1e-9);
    if (hallado) return hallado;
  }
}

function led() {
  const [vs, vf, ma] = ["vs", "vf", "ma"].map(numero);
  if (![vs, vf, ma].every(valido)) return $("r-led").textContent = "Completa los tres datos con números mayores que cero.";
  if (vs <= vf) return $("r-led").textContent = "La fuente debe tener más voltaje que el LED.";
  const exacta = (vs - vf) / (ma / 1000);
  const r = comercial(exacta);
  const i = (vs - vf) / r;
  const p = (vs - vf) * i;
  const vatios = [0.25, 0.5, 1, 2, 5].find(w => w >= 2 * p);
  $("r-led").textContent = `Usa: ${ohmios(r)}\nCálculo exacto: ${ohmios(exacta)}\nCorriente real: ${corto(i * 1000)} mA\n` +
    `Potencia: ${corto(p)} W (${vatios ? "usa una de " + corto(vatios) + " W o más" : "se necesita una de alta potencia"})`;
}

$("colores").addEventListener("change", colores);
$("ohm").addEventListener("input", ohm);
$("led").addEventListener("input", led);
colores();
ohm();
led();
