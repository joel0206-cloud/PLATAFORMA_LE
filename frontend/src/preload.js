const { contextBridge } = require('electron');

const BASE_URL = 'http://localhost:3000';

/* ================================
   FUNCIÓN GENÉRICA FETCH
================================ */
async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    // Validar errores HTTP
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error ${response.status}: ${errorText}`);
    }

    // Si no hay contenido
    if (response.status === 204) return null;

    return await response.json();

  } catch (error) {
    console.error('API ERROR:', error);
    throw error;
  }
}

/* ================================
   EXPONER API AL RENDERER
================================ */
contextBridge.exposeInMainWorld('educacionApp', {

  /* ---------- PROFESORES ---------- */
  getProfesores: () =>
    apiRequest('/api/profesores'),

  createProfesor: (data) =>
    apiRequest('/api/profesores', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  deleteProfesor: (id) =>
    apiRequest(`/api/profesores/${id}`, {
      method: 'DELETE'
    }),

  updateProfesor: (id, data) =>
    apiRequest(`/api/profesores/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  /* ---------- ESTUDIANTES ---------- */
  getEstudiantes: () =>
    apiRequest('/api/estudiantes'),

  createEstudiante: (data) =>
    apiRequest('/api/estudiantes', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  updateEstudiante: (id, data) =>
    apiRequest(`/api/estudiantes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  deleteEstudiante: (id) =>
    apiRequest(`/api/estudiantes/${id}`, {
      method: 'DELETE'
    }),

  /* ---------- CURSOS ---------- */
  getCursos: () =>
    apiRequest('/api/cursos'),

  createCurso: (data) =>
    apiRequest('/api/cursos', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  /* ---------- NOTIFICACIONES ---------- */
  showNotification: (message) => {
    if (Notification.isSupported()) {
      new Notification('📚 Plataforma Educativa', { body: message });
    } else {
      console.warn('Notificaciones no soportadas');
    }
  }
});