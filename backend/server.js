require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Importar rutas correctas
const estudianteRoutes = require('./routes/estudianteRoutes');
const profesorRoutes = require('./routes/profesorRoutes'); 
const cursoRoutes = require('./routes/cursoRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas principales
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/profesores', profesorRoutes);
app.use('/api/cursos', cursoRoutes);


// Healthcheck
app.get('/', (req, res) => {
  res.json({ message: 'API Plataforma Educativa funcionando' });
});

// Middleware de errores
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});