const db = require('./db');

class Profesor {
  // Obtener todos los profesores 
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM profesores ORDER BY id_profesor DESC');
    return rows;
  }

  // Obtener profesor por ID
  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM profesores WHERE id_profesor = ?', [id]);
    return rows[0];
  }

  // Crear profesor
  static async create({ nombre, correo, contraseña, especialidad }) {
    const [result] = await db.query(
      'INSERT INTO profesores (nombre, correo, contraseña, especialidad) VALUES (?, ?, ?, ?)',
      [nombre, correo, contraseña, especialidad]
    );
    return { id_profesor: result.insertId, nombre, correo, especialidad };
  }

  // Actualizar profesor
  static async update(id, { nombre, correo, contraseña, especialidad }) {
    // build dynamic SET clause so that missing fields are ignored
    const updates = [];
    const params = [];

    if (nombre !== undefined) {
      updates.push('nombre = ?');
      params.push(nombre);
    }
    if (correo !== undefined) {
      updates.push('correo = ?');
      params.push(correo);
    }
    if (contraseña !== undefined) {
      updates.push('contraseña = ?');
      params.push(contraseña);
    }
    if (especialidad !== undefined) {
      updates.push('especialidad = ?');
      params.push(especialidad);
    }

    if (updates.length === 0) {
      // nothing to change
      return false;
    }

    params.push(id); // for WHERE clause
    const sql = `UPDATE profesores SET ${updates.join(', ')} WHERE id_profesor = ?`;
    const [result] = await db.query(sql, params);
    return result.affectedRows > 0;
  }

  // Obtener profesor por email y contraseña (para login)
  static async findByEmailAndPassword(correo, contraseña) {
    try {
      console.log('DB Query - Buscando profesor:', { correo, contraseña: '***' });
      const query = 'SELECT id_profesor, nombre, correo, especialidad FROM profesores WHERE correo = ? AND contraseña = ?';
      console.log('Query SQL:', query);
      const [rows] = await db.query(query, [correo, contraseña]);
      console.log('Query resultado:', rows);
      return rows[0] || null;
    } catch (error) {
      console.error('DB Error en findByEmailAndPassword:', error.message);
      throw error;
    }
  }

  // Eliminar profesor
  static async delete(id) {
    const [result] = await db.query('DELETE FROM profesores WHERE id_profesor = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Profesor;