// ---------- Estado guardado ----------
const CLAVE = "mallaMecatronicaUNAL_v2";

function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado && guardado.materias) return guardado;
  } catch (e) { /* sin almacenamiento disponible */ }
  const inicial = { materias: {} };
  APROBADAS_INICIALES.forEach(id => { inicial.materias[id] = { estado: "aprobada" }; });
  return inicial;
}

function guardarEstado() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* ignorar */ }
}

let estado = cargarEstado();
let filtro = "todos";
let materiaAbierta = null;

const info = id => estado.materias[id] || (estado.materias[id] = { estado: "pendiente" });
const todas = MALLA.flatMap(s => s.materias.map(m => ({ ...m, semestre: s.semestre })));
const buscar = id => todas.find(m => m.id === id);

// ---------- Render de la malla ----------
const contenedor = document.getElementById("malla");

function nombreVisible(m) {
  const custom = info(m.id).nombreLibre;
  return custom && custom.trim() ? custom.trim() : m.nombre;
}

function render() {
  contenedor.innerHTML = "";
  MALLA.forEach(sem => {
    const col = document.createElement("article");
    col.className = "semestre";

    const contables = sem.materias.filter(m => m.comp !== "N");
    const crTotal = contables.reduce((a, m) => a + m.cr, 0);
    const crAprob = contables.filter(m => info(m.id).estado === "aprobada").reduce((a, m) => a + m.cr, 0);
    const completo = sem.materias.every(m => info(m.id).estado === "aprobada");
    if (completo) col.classList.add("completo");

    col.innerHTML = `
      <div class="sem-head">
        <h2>Semestre ${sem.semestre}${completo ? '<span class="badge-completo">Completo</span>' : ""}</h2>
        <span class="sem-cr">${crAprob}/${crTotal} cr</span>
      </div>
      <div class="sem-bar"><div style="width:${crTotal ? (crAprob / crTotal) * 100 : 0}%"></div></div>
    `;

    sem.materias.forEach(m => {
      const e = info(m.id);
      const card = document.createElement("div");
      card.className = `materia ${e.estado}`;
      card.dataset.comp = m.comp;
      card.dataset.id = m.id;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", e.estado === "aprobada");
      if (filtro !== "todos" && m.comp !== filtro) card.classList.add("atenuada");

      const meta = m.comp === "N" ? `${m.grupo} · no suma créditos`
        : [m.codigo, m.grupo].filter(Boolean).join(" · ");
      const crTexto = m.comp === "N" ? "N" : m.cr;

      card.innerHTML = `
        <span class="m-nombre">${nombreVisible(m)}</span>
        <span class="m-meta">${meta}</span>
        ${e.estado === "cursando" ? '<span class="pill-curs">Cursando</span>' : ""}
        ${e.nota !== undefined && e.nota !== "" ? `<span class="m-nota">Nota ${Number(e.nota).toFixed(1)}</span>` : ""}
        <span class="m-cr" title="Créditos"><span>${crTexto}</span></span>
        <button class="m-info-btn" aria-label="Detalles de ${m.nombre}">ⓘ</button>
      `;

      card.addEventListener("click", ev => {
        if (ev.target.closest(".m-info-btn")) { abrirModal(m.id); return; }
        alternar(m.id, card);
      });
      card.addEventListener("keydown", ev => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); alternar(m.id, card); }
      });
      col.appendChild(card);
    });

    contenedor.appendChild(col);
  });
  actualizarProgreso();
}

function alternar(id, card) {
  const e = info(id);
  e.estado = e.estado === "aprobada" ? "pendiente" : "aprobada";
  guardarEstado();
  if (card) card.classList.add("pop");
  setTimeout(render, card ? 120 : 0);
}

// ---------- Progreso ----------
function actualizarProgreso() {
  const programa = todas.filter(m => ["F", "D", "L"].includes(m.comp));
  const aprob = programa.filter(m => info(m.id).estado === "aprobada");
  const curs = programa.filter(m => info(m.id).estado === "cursando");
  const crAprob = aprob.reduce((a, m) => a + m.cr, 0);
  const crCurs = curs.reduce((a, m) => a + m.cr, 0);
  const pct = Math.min(100, (crAprob / CREDITOS_PROGRAMA) * 100);
  const pctCurs = Math.min(100, ((crAprob + crCurs) / CREDITOS_PROGRAMA) * 100);

  animarNumero("pct", pct, 1);
  document.getElementById("crAprob").textContent = crAprob;
  document.getElementById("relleno").style.width = pct + "%";
  document.getElementById("rellenoCursando").style.width = pctCurs + "%";
  document.getElementById("barraMain").setAttribute("aria-valuenow", pct.toFixed(1));

  const totalMaterias = todas.filter(m => m.comp !== "N").length;
  const matAprob = todas.filter(m => m.comp !== "N" && info(m.id).estado === "aprobada").length;
  document.getElementById("matAprob").textContent = `${matAprob}/${totalMaterias}`;

  // Promedio ponderado por créditos (solo materias con nota)
  const conNota = todas.filter(m => m.comp !== "N" && m.cr > 0 && info(m.id).nota !== undefined && info(m.id).nota !== "");
  const crNota = conNota.reduce((a, m) => a + m.cr, 0);
  const suma = conNota.reduce((a, m) => a + m.cr * Number(info(m.id).nota), 0);
  document.getElementById("papa").textContent = crNota ? (suma / crNota).toFixed(2) : "—";

  // Semestre actual: el primero que no está completo
  const actual = MALLA.find(s => !s.materias.every(m => info(m.id).estado === "aprobada"));
  document.getElementById("semActual").textContent = actual ? actual.semestre : "🎓";

  // Por componente
  const comps = document.getElementById("componentes");
  comps.innerHTML = "";
  ["F", "D", "L"].forEach(c => {
    const meta = COMPONENTES[c].meta;
    const hecho = todas.filter(m => m.comp === c && info(m.id).estado === "aprobada").reduce((a, m) => a + m.cr, 0);
    const div = document.createElement("div");
    div.className = "comp";
    div.innerHTML = `
      <div class="comp-top"><b>${COMPONENTES[c].nombre}</b><span>${hecho}/${meta}</span></div>
      <div class="mini"><div style="width:${Math.min(100, (hecho / meta) * 100)}%; background: var(--c-${c})"></div></div>
    `;
    comps.appendChild(div);
  });
}

let pctAnterior = 0;
function animarNumero(idEl, destino, dec) {
  const el = document.getElementById(idEl);
  const inicio = pctAnterior;
  const t0 = performance.now();
  const dur = 500;
  function paso(t) {
    const p = Math.min(1, (t - t0) / dur);
    const v = inicio + (destino - inicio) * (1 - Math.pow(1 - p, 3));
    el.textContent = v.toFixed(dec);
    if (p < 1) requestAnimationFrame(paso);
  }
  requestAnimationFrame(paso);
  pctAnterior = destino;
}

// ---------- Modal de detalle ----------
const modal = document.getElementById("modal");
const nombreComp = { F: "Fundamentación", D: "Disciplinar", L: "Libre elección", E: "Lengua extranjera", N: "Nivelación" };

function abrirModal(id) {
  const m = buscar(id);
  const e = info(id);
  materiaAbierta = id;
  document.getElementById("mSem").textContent = `Semestre ${m.semestre}`;
  document.getElementById("mTitulo").textContent = m.nombre;
  document.getElementById("mCr").textContent = m.comp === "N" ? "No suma" : (m.nota_cr ? `${m.cr} (${m.nota_cr})` : m.cr);
  document.getElementById("mCod").textContent = m.codigo || "Según la que inscribas";
  document.getElementById("mComp").textContent = nombreComp[m.comp];
  document.getElementById("mGrupo").textContent = m.grupo;
  document.getElementById("mReqFila").style.display = m.req ? "" : "none";
  document.getElementById("mReq").textContent = m.req || "";

  const inputLibre = document.getElementById("mNombreLibre");
  inputLibre.style.display = m.editable ? "" : "none";
  inputLibre.value = e.nombreLibre || "";

  document.getElementById("mNota").value = e.nota ?? "";
  const esNiv = m.comp === "N";
  document.getElementById("mNota").style.display = esNiv ? "none" : "";
  document.querySelector('label[for="mNota"]').style.display = esNiv ? "none" : "";
  marcarEstado(e.estado);
  modal.hidden = false;
}

function marcarEstado(est) {
  document.querySelectorAll("#mEstados button").forEach(b => b.classList.toggle("activo", b.dataset.estado === est));
}

function cerrarModal() {
  modal.hidden = true;
  materiaAbierta = null;
  render();
}

document.querySelectorAll("#mEstados button").forEach(b => {
  b.addEventListener("click", () => {
    info(materiaAbierta).estado = b.dataset.estado;
    marcarEstado(b.dataset.estado);
    guardarEstado();
  });
});

document.getElementById("mNota").addEventListener("input", ev => {
  let v = ev.target.value;
  if (v !== "") v = Math.max(0, Math.min(5, Number(v)));
  info(materiaAbierta).nota = v;
  guardarEstado();
});

document.getElementById("mNombreLibre").addEventListener("input", ev => {
  info(materiaAbierta).nombreLibre = ev.target.value;
  guardarEstado();
});

modal.addEventListener("click", ev => { if (ev.target.closest("[data-cerrar]")) cerrarModal(); });
document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !modal.hidden) cerrarModal(); });

// ---------- Filtros ----------
document.querySelectorAll("#filtros .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    filtro = chip.dataset.filtro;
    document.querySelectorAll("#filtros .chip").forEach(c => c.classList.toggle("activo", c === chip));
    render();
  });
});

// ---------- Reiniciar ----------
document.getElementById("reiniciar").addEventListener("click", () => {
  if (confirm("¿Seguro que quieres borrar todo tu avance, notas y nombres de electivas?")) {
    estado = { materias: {} };
    guardarEstado();
    render();
  }
});

render();
