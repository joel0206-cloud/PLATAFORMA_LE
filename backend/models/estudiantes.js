const db = require('./db');

class Estudiante {
  // Obtener todos los alumnos
  static async findAll() {
    const [rows] = await db.query(
      `SELECT id_alumno, nombre, correo, matricula, nivel_ingles
       FROM alumnos
       ORDER BY id_alumno DESC`
    );
    return rows;
  }

  // Crear alumno
  static async create({ nombre, correo, contraseña, matricula, nivel_ingles }) {
    const [result] = await db.query(
      'INSERT INTO alumnos (nombre, correo, contraseña, matricula, nivel_ingles) VALUES (?, ?, ?, ?, ?)',
      [nombre, correo, contraseña, matricula, nivel_ingles]
    );
    return { id_alumno: result.insertId, nombre, correo, matricula, nivel_ingles };
  }

  // Actualizar alumno
  static async update(id, { nombre, correo, contraseña, matricula, nivel_ingles }) {
    const [result] = await db.query(
      'UPDATE alumnos SET nombre=?, correo=?, contraseña=?, matricula=?, nivel_ingles=? WHERE id_alumno=?',
      [nombre, correo, contraseña, matricula, nivel_ingles, id]
    );
    return result.affectedRows > 0;
  }

  // Obtener alumno por ID
  static async findById(id) {
    const [rows] = await db.query(
      'SELECT id_alumno, nombre, correo, matricula, nivel_ingles FROM alumnos WHERE id_alumno=?',
      [id]
    );
    return rows[0];
  }

  // Eliminar alumno
  static async delete(id) {
    const [result] = await db.query('DELETE FROM alumnos WHERE id_alumno=?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Estudiante;