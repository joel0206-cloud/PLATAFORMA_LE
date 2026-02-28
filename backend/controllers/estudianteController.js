const pool = require('../models/db');

// Obtener todos los estudiantes (alumnos)
const getAllEstudiantes = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT id_alumno, nombre, correo, matricula, nivel_ingles
      FROM alumnos
      LIMIT 100
    `);
    res.json(rows);
  } catch (error) {
    console.error('ERROR getAllEstudiantes:', error);
    res.status(500).json({ error: 'Error cargando estudiantes' });
  }
};

// Crear estudiante
const createEstudiante = async (req, res) => {
  try {
    const { nombre, correo, contraseña, matricula, nivel_ingles } = req.body;

    const [result] = await pool.query(
      'INSERT INTO alumnos (nombre, correo, contraseña, matricula, nivel_ingles) VALUES (?, ?, ?, ?, ?)',
      [nombre, correo, contraseña, matricula, nivel_ingles]
    );

    res.status(201).json({
      id_alumno: result.insertId,
      nombre,
      correo,
      matricula,
      nivel_ingles
    });
  } catch (error) {
    console.error('ERROR createEstudiante:', error);
    res.status(500).json({ error: error.message });
  }
};

// Actualizar estudiante
const updateEstudiante = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nombre, correo, contraseña, matricula, nivel_ingles } = req.body;

    // Verificar que existe
    const [exist] = await pool.query('SELECT id_alumno FROM alumnos WHERE id_alumno = ?', [id]);
    if (exist.length === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }

    await pool.query(
      'UPDATE alumnos SET nombre = ?, correo = ?, contraseña = ?, matricula = ?, nivel_ingles = ? WHERE id_alumno = ?',
      [nombre, correo, contraseña, matricula, nivel_ingles, id]
    );

    res.json({ message: 'Estudiante actualizado correctamente' });
  } catch (error) {
    console.error('ERROR updateEstudiante:', error);
    res.status(500).json({ error: error.message });
  }
};

// Eliminar estudiante
const deleteEstudiante = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [exist] = await pool.query('SELECT id_alumno FROM alumnos WHERE id_alumno = ?', [id]);
    if (exist.length === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }

    await pool.query('DELETE FROM alumnos WHERE id_alumno = ?', [id]);
    res.json({ message: 'Estudiante eliminado correctamente' });
  } catch (error) {
    console.error('ERROR deleteEstudiante:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllEstudiantes,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante
};
