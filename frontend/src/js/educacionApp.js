window.educacionApp = {
  // ================================
  // PROFESORES 
  // ================================
  async getProfesores() {
    const res = await fetch('http://localhost:3000/api/profesores');
    if (!res.ok) throw new Error('Error al obtener profesores');
    return res.json();
  },

  async createProfesor(data) {
    const res = await fetch('http://localhost:3000/api/profesores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al crear profesor');
    return res.json();
  },

  async eliminarProfesor(id) {
    const res = await fetch(`http://localhost:3000/api/profesores/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Error al eliminar profesor');
    return res.json();
  },

  async actualizarProfesor(id, data) {
    const res = await fetch(`http://localhost:3000/api/profesores/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al actualizar profesor');
    return res.json();
  },

  // ================================
  // ESTUDIANTES
  // ================================
  async getEstudiantes() {
    const res = await fetch('http://localhost:3000/api/estudiantes');
    if (!res.ok) throw new Error('Error al obtener estudiantes');
    return res.json();
  },

  async createEstudiante(data) {
    const res = await fetch('http://localhost:3000/api/estudiantes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al crear estudiante');
    return res.json();
  },

  async eliminarEstudiante(id) {
    const res = await fetch(`http://localhost:3000/api/estudiantes/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Error al eliminar estudiante');
    return res.json();
  },

  async actualizarEstudiante(id, data) {
    const res = await fetch(`http://localhost:3000/api/estudiantes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al actualizar estudiante');
    return res.json();
  }
};