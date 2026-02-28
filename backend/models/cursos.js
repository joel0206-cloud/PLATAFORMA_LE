const db = require('./db');

class Curso {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM cursos ORDER BY id_curso DESC');
    console.log('Cursos obtenidos:', rows);
    return rows;
  }

  static async create({ nombre, descripcion, nivel, id_profesor }) {
    const [result] = await db.query(
      'INSERT INTO cursos (nombre, descripcion, nivel, id_profesor) VALUES (?, ?, ?, ?)',
      [nombre, descripcion, nivel, id_profesor]
    );
    return { id_curso: result.insertId, nombre, descripcion, nivel, id_profesor };
  }
}

module.exports = Curso;
