const Curso = require('../models/cursos');

const getAllCursos = async (req, res, next) => {
  try {
    const cursos = await Curso.findAll();
    res.json(cursos);
  } catch (err) {
    next(err);
  }
};

const createCurso = async (req, res, next) => {
  try {
    const { nombre, descripcion, nivel, id_profesor } = req.body;
    if (!nombre || !id_profesor) {
      return res.status(400).json({ message: 'Nombre e id_profesor son obligatorios' });
    }
    const nuevo = await Curso.create({ nombre, descripcion, nivel, id_profesor });
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllCursos,
  createCurso
};
