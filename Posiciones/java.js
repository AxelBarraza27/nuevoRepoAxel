const TOTAL_ESTANTERIAS = 20;
const NIVELES = 4;

const contenedor = document.getElementById("contenedor");
const btnBuscar = document.getElementById("btnBuscar");
const btnExportar = document.getElementById("btnExportar");

btnBuscar.addEventListener("click", buscarCodigo);
btnExportar.addEventListener("click", exportarExcel);

// Crear estanterías
for (let e = 1; e <= TOTAL_ESTANTERIAS; e++) {
    const estanteria = document.createElement("div");
    estanteria.className = "estanteria";

    estanteria.innerHTML = `
        <h2>Estantería E${pad(e)}</h2>
        <table>
            <thead>
                <tr>
                    <th>Nivel</th>
                    ${crearHeaders()}
                </tr>
            </thead>
            <tbody>
                ${crearFilas(e)}
            </tbody>
        </table>
    `;

    contenedor.appendChild(estanteria);
}

// Crear encabezados
function crearHeaders() {
    let html = "";
    for (let i = 1; i <= 5; i++) html += `<th class="lado-a">A${i}</th>`;
    for (let i = 1; i <= 5; i++) html += `<th class="lado-b">B${i}</th>`;
    return html;
}

// Crear filas
function crearFilas(estanteria) {
    let filas = "";
    for (let n = 1; n <= NIVELES; n++) {
        filas += `<tr><td>N${n}</td>`;
        ["A", "B"].forEach(lado => {
            for (let i = 1; i <= 5; i++) {
                const codigo = `E${pad(estanteria)}-N${n}-${lado}${i}`;
                filas += `
                    <td class="posicion libre"
                        data-codigo="${codigo}"
                        contenteditable="true"
                        onclick="toggleEstado(this)">
                        ${codigo}
                    </td>`;
            }
        });
        filas += "</tr>";
    }
    return filas;
}

// Cambiar estado libre / ocupado
function toggleEstado(celda) {
    celda.classList.toggle("libre");
    celda.classList.toggle("ocupado");
}

// Buscar código
function buscarCodigo() {
    document.querySelectorAll(".highlight").forEach(c => c.classList.remove("highlight"));

    const valor = document.getElementById("buscar").value.trim().toUpperCase();
    if (!valor) return;

    const celda = document.querySelector(`[data-codigo="${valor}"]`);
    if (celda) {
        celda.classList.add("highlight");
        celda.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
        alert("Código no encontrado");
    }
}

// Exportar a Excel (CSV)
function exportarExcel() {
    let csv = "Estantería,Nivel,Ubicación,Estado\n";

    document.querySelectorAll(".posicion").forEach(celda => {
        const estado = celda.classList.contains("ocupado") ? "Ocupado" : "Libre";
        const partes = celda.dataset.codigo.split("-");
        csv += `${partes[0]},${partes[1]},${celda.dataset.codigo},${estado}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "layout_estanterias.csv";
    link.click();
}

// Formato E01, E02...
function pad(num) {
    return String(num).padStart(2, "0");
}
