const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// CONEXION A LA BASE DE DATOS
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin1234',
  database: 'zen_spa',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

db.getConnection((err, connection) => {
  if (err) {
    console.log('âŒ Error conectando a MySQL:', err);
    return;
  }
  console.log('âœ… Conectado a MySQL correctamente');
  connection.release();
});

// RUTAS
app.use('/api/turnos', require('./routes/turnos')(db));
app.use('/api/clientes', require('./routes/clientes')(db));
app.use('/api/mascotas', require('./routes/mascotas')(db));
app.use('/api/servicios', require('./routes/servicios')(db));
app.use('/api/profesionales', require('./routes/profesionales')(db));
app.use('/api/bloqueos', require('./routes/bloqueos')(db));
app.use('/api/caniles', require('./routes/caniles')(db));
app.use('/api/disponibilidad', require('./routes/disponibilidad')(db));
app.use('/api/estadisticas', require('./routes/estadisticas')(db));

// RUTA DE PRUEBA
app.get('/', (req, res) => {
  res.json({ mensaje: 'ðŸ¾ Zen Spa API funcionando!' });
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
