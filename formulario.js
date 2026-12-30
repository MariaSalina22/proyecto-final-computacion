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

<!DOCTYPE html>
<!-- Laboratorio de Código - Computación III -->
<!-- Práctica de Estilos y Multimedia -->
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Salina y Asociados es una firma de contabilidad y asesoría fiscal para pequeñas y medianas empresas.">
  <meta name="keywords" content="contabilidad, asesoría fiscal, impuestos, auditoría, nómina, empresa">
  <meta name="author" content="Maria Salina">
  <title>Salina y Asociados | Contabilidad y Asesoría Fiscal</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <header id="inicio">
    <h1>Salina y Asociados</h1>
    <p>Contabilidad y asesoría fiscal para tu negocio</p>
  </header>

  <nav>
    <a href="#nosotros">Nosotros</a>
    <a href="#servicios">Servicios</a>
    <a href="#proceso">Cómo trabajamos</a>
    <a href="#contacto">Contacto</a>
    <a href="detalle.html">Detalle de servicios</a>
    <a href="#portales">Portales oficiales</a>
    <a href="formulario.html">Solicitud de cliente</a>
  </nav>

  <!-- MARQUESINA hecha con animación CSS3 -->
  <div class="marquesina">
    <p>📢 Primera consulta sin costo · Declaraciones a tiempo · Atención a PYMES · Lunes a viernes de 8:00 a. m. a 5:00 p. m.</p>
  </div>

  <main>
    <img class="banner" src="img/banner.jpg" width="900" height="300" alt="Ilustración de gráficos financieros en ascenso">

    <section id="nosotros">
      <h2>Quiénes somos</h2>
      <p>Somos una firma contable que lleva <strong>más de diez años</strong> trabajando con pequeñas y medianas empresas. Nos encargamos de que tus libros estén al día y de que cumplas con tus obligaciones ante el fisco <em>sin tanto enredo</em>.</p>
      <p>Nuestro equipo está formado por contadores públicos y técnicos con experiencia en distintos sectores como:</p>
      <ul>
        <li>Comercio</li>
        <li>Servicios</li>
        <li>Construcción</li>
      </ul>
      <blockquote>“Cuentas claras, decisiones seguras.”</blockquote>
    </section>

    <hr>

    <section id="servicios">
      <h2>Nuestros servicios</h2>
      <div class="con-imagen">
        <img src="img/calculadora.jpg" width="320" height="240" loading="lazy" alt="Ilustración de una calculadora">
        <div>
          <article>
            <h3>Contabilidad general</h3>
            <p>Registro de operaciones, estados financieros y conciliaciones bancarias cada mes.</p>
          </article>
          <article>
            <h3>Asesoría fiscal</h3>
            <p>Declaración de impuestos, planificación tributaria y apoyo ante revisiones.</p>
          </article>
          <article>
            <h3>Nómina y personal</h3>
            <p>Cálculo de sueldos, prestaciones y cargas sociales de tus empleados.</p>
          </article>
          <article>
            <h3>Auditoría</h3>
            <p>Revisión de cuentas para detectar errores y mejorar el control interno.</p>
          </article>
        </div>
      </div>
    </section>

    <hr>

    <section id="proceso">
      <h2>Cómo trabajamos</h2>
      <div class="con-imagen">
        <div>
          <ol>
            <li><strong>Diagnóstico:</strong> conocemos tu empresa y sus necesidades.</li>
            <li><strong>Organización:</strong> ordenamos tus facturas y documentos.</li>
            <li><strong>Registro:</strong> llevamos tu contabilidad cada mes.</li>
            <li><strong>Informe:</strong> te explicamos los resultados con claridad.</li>
          </ol>
        </div>
        <img src="img/documentos.jpg" width="320" height="240" loading="lazy" alt="Ilustración de documentos revisados">
      </div>
    </section>

    <hr>

    <section id="contacto">
      <h2>Contáctanos</h2>
      <p>Escríbenos o llámanos para agendar una primera consulta sin costo.</p>
      <ul>
        <li>Correo: contacto@salinaasociados.com</li>
        <li>Teléfono: 0000-0000</li>
        <li>Horario: lunes a viernes, de 8:00 a. m. a 5:00 p. m.</li>
      </ul>
    </section>

    <hr>

    <!-- FRAME: muestra archivos locales dentro de esta página -->
    <section id="consulta">
      <h2>Consulta rápida</h2>
      <p>
        <a href="detalle.html#contabilidad" target="marco">Contabilidad</a> |
        <a href="detalle.html#fiscal" target="marco">Asesoría fiscal</a> |
        <a href="requisitos.html" target="marco">Requisitos</a>
      </p>
      <iframe name="marco" src="requisitos.html" title="Consulta rápida"></iframe>
    </section>

    <hr>

    <!-- ENLACES EXTERNOS -->
    <section id="portales">
      <h2>Portales oficiales</h2>
      <ul>
        <li><a href="http://www.seniat.gob.ve" target="_blank" rel="noopener noreferrer">SENIAT (tributos y aduanas)</a></li>
        <li><a href="http://www.cgr.gob.ve" target="_blank" rel="noopener noreferrer">Contraloría General de la República</a></li>
      </ul>
    </section>
  </main>

  <footer>
    <p><a href="#inicio">▲ Volver arriba</a></p>
    <h4>Salina y Asociados</h4>
    <p>&copy; 2026 Todos los derechos reservados</p>
    <p>Sitio elaborado por Maria Salina como práctica de Computación III</p>
  </footer>
</body>
</html>

# Salina y Asociados – Proyecto Final de Computación III

Autora: Maria Salina

## Contenido
- `index.html`: página principal (estilos, multimedia, enlaces y frames)
- `detalle.html`, `requisitos.html`: páginas enlazadas
- `formulario.html`, `formulario.js`: captura con validación, tabla y exportación a CSV
- `estilos.css`, `img/`: diseño e imágenes
- `basedatos/salina.sql`: base de datos de clientes y solicitudes

## Automatización administrativa
El formulario valida los datos, calcula la cuota y exporta los registros a Excel.
Los registros quedan en el navegador de cada usuario; la base SQL es independiente.

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Detalle de servicios | Salina y Asociados</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <main>
    <section>
      <h2>Detalle de servicios</h2>
      <p><a href="#contabilidad">Contabilidad</a> | <a href="#fiscal">Asesoría fiscal</a></p>
      <article id="contabilidad">
        <h3>Contabilidad general</h3>
        <p>Registro de operaciones, estados financieros y conciliaciones bancarias cada mes.</p>
      </article>
      <article id="fiscal">
        <h3>Asesoría fiscal</h3>
        <p>Declaración de impuestos, planificación tributaria y apoyo ante revisiones.</p>
      </article>
      <p><a href="index.html" target="_top">Volver al inicio</a></p>
    </section>
  </main>
</body>
</html>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Requisitos | Salina y Asociados</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <main>
    <section>
      <h2>Requisitos</h2>
      <p>Para la primera consulta, trae:</p>
      <ul>
        <li>Registro fiscal de la empresa (RIF)</li>
        <li>Últimas declaraciones de impuestos</li>
        <li>Facturas y estados de cuenta recientes</li>
      </ul>
      <p><a href="index.html" target="_top">Volver al inicio</a></p>
    </section>
  </main>
</body>
</html>

/* Reinicio básico */
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

/* Tipografías y fondo general */
body { font-family: "Segoe UI", Arial, sans-serif; background: #eef2f5; color: #2b2b2b; line-height: 1.6; }
h1, h2, h3, h4 { font-family: Georgia, "Times New Roman", serif; }

/* Encabezado */
header { background: linear-gradient(to right, #1f3a5f, #3d6a9e); color: white; padding: 40px 20px; text-align: center; }
header h1 { font-size: 2.6rem; letter-spacing: 2px; text-shadow: 2px 2px 4px rgba(0,0,0,.4); }
header p { margin-top: 10px; font-style: italic; }

/* Menú fijo al desplazarse */
nav { background: #162b47; padding: 12px; text-align: center; position: sticky; top: 0; z-index: 10; }
nav a { color: white; text-decoration: none; margin: 0 15px; display: inline-block; transition: color .3s; }
nav a:hover { color: #f2c14e; text-decoration: underline; }

/* Marquesina */
.marquesina { background: #f2c14e; color: #162b47; font-weight: bold; overflow: hidden; white-space: nowrap; padding: 8px 0; }
.marquesina p { display: inline-block; padding-left: 100%; animation: desplazar 22s linear infinite; }
.marquesina:hover p { animation-play-state: paused; }
@keyframes desplazar {
  from { transform: translateX(0); }
  to   { transform: translateX(-100%); }
}

/* Contenido */
main { max-width: 900px; margin: 30px auto; padding: 0 20px; }
section { background: white; padding: 25px; border-radius: 8px; box-shadow: 0 3px 10px rgba(0,0,0,.08); scroll-margin-top: 60px; }
h2 { color: #1f3a5f; margin-bottom: 12px; border-left: 6px solid #f2c14e; padding-left: 10px; }
h3 { color: #3d6a9e; }
p { margin-bottom: 10px; }
ul, ol { margin-left: 25px; }
li::marker { color: #3d6a9e; font-weight: bold; }
ol li { margin-bottom: 8px; }
blockquote { margin-top: 15px; padding: 12px; background: #eef2f5; font-family: Georgia, serif; font-style: italic; text-align: center; }
article { margin-bottom: 10px; border-bottom: 1px solid #d5dde5; }
article:last-child { border-bottom: none; }

/* Líneas divisorias */
hr { border: none; height: 3px; margin: 30px 0; background: linear-gradient(to right, transparent, #3d6a9e, transparent); }

/* Imágenes adaptables */
img { max-width: 100%; height: auto; display: block; border-radius: 8px; }
.banner { width: 100%; margin-bottom: 30px; }
.con-imagen { display: flex; gap: 25px; align-items: center; }
.con-imagen > div { flex: 1; }
.con-imagen > img { width: 300px; transition: transform .3s; }
.con-imagen > img:hover { transform: scale(1.04); }

/* Pie de página */
footer { background: #162b47; color: white; padding: 25px 20px; text-align: center; }

/* Pantallas pequeñas */
@media (max-width: 650px) {
  .con-imagen { flex-direction: column; }
  header h1 { font-size: 1.8rem; }
}

/* Frame y enlaces del pie */
iframe { width: 100%; height: 350px; border: 2px solid #3d6a9e; border-radius: 8px; }
footer a { color: #f2c14e; }

/* Formulario */
fieldset { border: 1px solid #d5dde5; border-radius: 8px; padding: 15px; margin-bottom: 15px; }
legend { color: #1f3a5f; font-weight: bold; padding: 0 6px; }
label { display: block; margin-top: 8px; }
input, select, textarea { width: 100%; padding: 8px; font: inherit; border: 1px solid #9fb0c3; border-radius: 5px; }
input[type="checkbox"] { width: auto; }
input:user-invalid, select:user-invalid, textarea:user-invalid { border-color: #c0392b; }
button { background: #1f3a5f; color: white; border: 0; border-radius: 5px; padding: 10px 18px; margin: 5px 5px 5px 0; cursor: pointer; }
.tabla { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #d5dde5; padding: 6px; text-align: left; }

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Formulario de captura de clientes y solicitudes de crédito.">
  <title>Solicitud de cliente | Salina y Asociados</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <header><h1>Salina y Asociados</h1><p>Captura de clientes y solicitudes de crédito</p></header>
  <nav><a href="index.html">Inicio</a></nav>
  <main>
    <section>
      <h2>Nueva solicitud</h2>
      <form id="solicitud">
        <fieldset>
          <legend>Datos del cliente</legend>
          <label>Nombre o razón social
            <input name="nombre" required minlength="3" maxlength="80"></label>
          <label>Cédula o RIF
            <input name="documento" required pattern="[VEJGvejg]-?[0-9][0-9.\-]{5,11}" placeholder="V-12345678" title="Letra V, E, J o G seguida del número"></label>
          <label>Correo
            <input type="email" name="correo" required></label>
          <label>Teléfono
            <input type="tel" name="telefono" required pattern="[0-9]{4}-?[0-9]{7}" placeholder="0412-1234567" title="11 dígitos"></label>
        </fieldset>
        <fieldset>
          <legend>Solicitud</legend>
          <label>Tipo de solicitud
            <select name="tipo" required>
              <option value="">Seleccione…</option>
              <option>Registro de cliente</option>
              <option>Crédito</option>
            </select></label>
          <label>Actividad
            <select name="actividad" required>
              <option value="">Seleccione…</option>
              <option>Comercio</option><option>Servicios</option><option>Construcción</option>
            </select></label>
          <label>Ingreso mensual (Bs.)
            <input type="number" name="ingreso" required min="1" step="0.01"></label>
          <label>Monto del crédito (Bs.)
            <input type="number" name="monto" min="1" step="0.01" disabled></label>
          <label>Plazo
            <select name="plazo" disabled>
              <option value="">Seleccione…</option>
              <option value="6">6 meses</option><option value="12">12 meses</option><option value="24">24 meses</option>
            </select></label>
          <label>Observaciones
            <textarea name="observaciones" rows="3" maxlength="300"></textarea></label>
          <label><input type="checkbox" required> Autorizo el uso de mis datos para esta solicitud</label>
        </fieldset>
        <button type="submit">Guardar solicitud</button>
        <button type="reset">Limpiar</button>
        <p id="mensaje" role="status"></p>
      </form>
    </section>
    <hr>
    <section>
      <h2>Solicitudes registradas</h2>
      <div class="tabla">
        <table>
          <thead><tr><th>Nombre</th><th>Documento</th><th>Tipo</th><th>Monto</th><th>Cuota sin interés</th></tr></thead>
          <tbody id="filas"></tbody>
        </table>
      </div>
      <button type="button" id="exportar">Exportar a Excel (CSV)</button>
      <button type="button" id="borrar">Borrar registros</button>
    </section>
  </main>
  <footer><p>Proyecto final de Computación III · Maria Salina · 2026</p></footer>
  <script src="formulario.js"></script>
</body>
</html>
