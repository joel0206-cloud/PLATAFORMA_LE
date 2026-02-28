const Profesor = require('../models/profesores');

// Obtener todos los profesores 
const getAllProfesores = async (req, res, next) => {
  try {
    const profesores = await Profesor.findAll();
    res.json(profesores);
  } catch (err) {
    next(err);
  }
};

// Obtener profesor por ID
const getProfesorById = async (req, res, next) => {
  try {
    const profesor = await Profesor.findById(req.params.id);
    if (!profesor) return res.status(404).json({ message: 'Profesor no encontrado' });
    res.json(profesor);
  } catch (err) {
    next(err);
  }
};

// Crear profesor
const createProfesor = async (req, res, next) => {
  try {
    const { nombre, correo, contraseña, especialidad } = req.body;
    if (!nombre || !correo || !contraseña || !especialidad) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }
    const nuevo = await Profesor.create({ nombre, correo, contraseña, especialidad });
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
};

// Actualizar profesor
const updateProfesor = async (req, res, next) => {
  try {
    console.log('updateProfesor body:', req.body);
    const ok = await Profesor.update(req.params.id, req.body);
    if (!ok) return res.status(404).json({ message: 'Profesor no encontrado' });
    res.json({ message: 'Profesor actualizado correctamente' });
  } catch (err) {
    console.error('ERROR updateProfesor:', err);
    next(err);
  }
};

const loginProfesor = async (req, res, next) => {
  try {
    console.log('=== LOGIN REQUEST ===');
    console.log('Body:', req.body);
    const { correo, contraseña } = req.body;
    
    if (!correo || !contraseña) {
      console.log('Falta email o contraseña');
      return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
    }
    
    console.log('Buscando profesor con correo:', correo);
    const profesor = await Profesor.findByEmailAndPassword(correo, contraseña);
    console.log('Resultado findByEmailAndPassword:', profesor);
    
    if (!profesor) {
      console.log('Profesor no encontrado o contraseña incorrecta');
      return res.status(401).json({ message: 'Email o contraseña incorrectos' });
    }
    
    // Login exitoso; devuelve datos del profesor (sin contraseña)
    console.log('Login exitoso para:', correo);
    res.json({
      message: 'Login exitoso',
      profesor: {
        id_profesor: profesor.id_profesor,
        nombre: profesor.nombre,
        correo: profesor.correo,
        especialidad: profesor.especialidad
      }
    });
  } catch (err) {
    console.error('ERROR loginProfesor:', err);
    next(err);
  }
};

// Eliminar profesor
const deleteProfesor = async (req, res, next) => {
  try {
    const ok = await Profesor.delete(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Profesor no encontrado' });
    res.json({ message: 'Profesor eliminado correctamente', deletedId: req.params.id });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProfesores,
  getProfesorById,
  createProfesor,
  updateProfesor,
  deleteProfesor,
  loginProfesor
};