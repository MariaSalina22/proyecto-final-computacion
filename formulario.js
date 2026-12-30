// Los registros se guardan en el navegador (localStorage)
const form = document.getElementById('solicitud');
const filas = document.getElementById('filas');
const mensaje = document.getElementById('mensaje');
const campos = ['nombre','documento','correo','telefono','tipo','actividad','ingreso','monto','plazo','observaciones'];
let registros = [];
try { registros = JSON.parse(localStorage.getItem('solicitudes')) || []; } catch (e) {}

function guardar() {
  try { localStorage.setItem('solicitudes', JSON.stringify(registros)); return true; }
  catch (e) { return false; }
}

function mostrar() {
  filas.replaceChildren();
  registros.forEach(r => {
    const fila = filas.insertRow();
    const cuota = r.monto ? (r.monto / r.plazo).toFixed(2) : '-';
    [r.nombre, r.documento, r.tipo, r.monto || '-', cuota]
      .forEach(v => fila.insertCell().textContent = v);
  });
}

// Monto y plazo solo se piden cuando es un crédito
function ajustar() {
  const credito = form.tipo.value === 'Crédito';
  [form.monto, form.plazo].forEach(c => { c.disabled = !credito; c.required = credito; });
}
form.tipo.addEventListener('change', ajustar);
form.addEventListener('reset', () => setTimeout(ajustar));

form.addEventListener('submit', e => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(form));
  if (!datos.nombre.trim()) { mensaje.textContent = 'Escriba un nombre válido.'; return; }
  registros.push(datos);
  mensaje.textContent = guardar() ? 'Solicitud guardada.' : 'Registrada, pero el navegador no permite conservarla.';
  mostrar();
  form.reset();
});

document.getElementById('exportar').addEventListener('click', () => {
  if (!registros.length) { mensaje.textContent = 'No hay registros para exportar.'; return; }
  const celda = v => {
    let t = String(v || '');
    if (/^[=+\-@]/.test(t)) t = "'" + t; // evita fórmulas en Excel
    return '"' + t.replace(/"/g, '""') + '"';
  };
  const csv = [campos, ...registros.map(r => campos.map(c => r[c]))]
    .map(f => f.map(celda).join(';')).join('\r\n');
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
  enlace.download = 'solicitudes.csv';
  enlace.click();
});

let confirmar = false;
document.getElementById('borrar').addEventListener('click', e => {
  if (!confirmar) { confirmar = true; e.target.textContent = 'Pulse otra vez para confirmar'; return; }
  registros = []; guardar(); mostrar();
  confirmar = false; e.target.textContent = 'Borrar registros';
});

mostrar();
