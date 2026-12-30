-- Base de datos de clientes y solicitudes (datos de ejemplo ficticios)
PRAGMA foreign_keys = ON;
CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  documento VARCHAR(15) NOT NULL UNIQUE,
  correo VARCHAR(80),
  telefono VARCHAR(15),
  actividad VARCHAR(20)
);
CREATE TABLE solicitudes (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  tipo VARCHAR(25) NOT NULL,
  ingreso DECIMAL(12,2) CHECK (ingreso > 0),
  monto DECIMAL(12,2),
  plazo INTEGER
);
INSERT INTO clientes VALUES (1,'Cliente Ejemplo','V-00000000','ejemplo@correo.com','0000-0000000','Comercio');
INSERT INTO solicitudes VALUES (1,1,'Crédito',5000,1200,12);
SELECT c.nombre, s.tipo, s.monto, s.monto / s.plazo AS cuota
FROM solicitudes s JOIN clientes c ON c.id = s.cliente_id;
