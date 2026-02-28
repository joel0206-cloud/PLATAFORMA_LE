const express = require('express');
const router = express.Router();
const profesorController = require('../controllers/profesorController');

// Test endpoint
router.post('/test', (req, res) => {
  res.json({ message: 'Ruta de profesores OK', body: req.body });
});

// Login
router.post('/login', profesorController.loginProfesor);

// CRUD Profesores
router.get('/', profesorController.getAllProfesores);
router.get('/:id', profesorController.getProfesorById);
router.post('/', profesorController.createProfesor);
router.put('/:id', profesorController.updateProfesor);
router.delete('/:id', profesorController.deleteProfesor);

module.exports = router; 
