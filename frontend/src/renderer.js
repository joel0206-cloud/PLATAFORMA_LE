/* ================================
   INICIO APP tutor

================================ */
document.addEventListener('DOMContentLoaded', initApp);

async function initApp() {
  console.log('window.educacionApp:', window.educacionApp);

  if (!window.educacionApp) {
    console.error('educacionApp NO disponible');
    return;
  }

  await cargarProfesores();
  await cargarEstudiantes();
  await cargarProfesoresParaSelect();
  await cargarProfesoresParaCurso();
  await cargarCursos();

  setupEventListeners();
  setupModalForm();
  setupModalProfesorForm(); // registrar listener del formulario de edición de profesores
}

/* ================================
   EVENTOS GENERALES
================================ */
function setupEventListeners() {
  // Tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const target = e.currentTarget.dataset.tab;

      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      e.currentTarget.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // Forms
  document.getElementById('formProfesor')
    ?.addEventListener('submit', handleCreateProfesor);
  document.getElementById('formCurso')
    ?.addEventListener('submit', handleCreateCurso);

  document.getElementById('formEstudiante')
    ?.addEventListener('submit', handleCreateEstudiante);
  }

/* ================================
   CARGAR PROFESORES
================================ */
async function cargarProfesores() {
  const lista = document.getElementById('listaProfesores');
  const total = document.getElementById('totalProfesores');

  lista.className = 'loading';
  lista.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';

  try {
    const profesores = await window.educacionApp.getProfesores();

    lista.innerHTML = profesores.map(prof => `
      <div class="profesor-item">
        <div class="profesor-info">
          <h3>${prof.nombre}</h3>
          <p><i class="fas fa-envelope"></i> ${prof.correo}</p>
          <p><i class="fas fa-book"></i> Especialidad: ${prof.especialidad}</p>
        </div>

        <button class="delete-btn"
            onclick="eliminarProfesor(${prof.id_profesor}, &quot;${prof.nombre}&quot;)"
            title="Eliminar ${prof.nombre}">
            <i class="fas fa-trash"></i> Eliminar
        </button>
        <button class="btn-edit"
            onclick="abrirModalEditarProfesor(
              ${prof.id_profesor},
              &quot;${prof.nombre}&quot;,
              &quot;${prof.correo}&quot;,
              &quot;${prof.especialidad}&quot;
            )">
            <i class="fas fa-edit"></i> Editar
        </button>
      </div>
    `).join('');

    total.textContent = profesores.length || 0;

  } catch (error) {
    console.error('ERROR PROFESORES:', error);
    lista.innerHTML = '<div class="error">Error conectando backend</div>';
  }
}

/* ================================
   CARGAR ESTUDIANTES
================================ */
async function cargarEstudiantes() {
  const lista = document.getElementById('listaEstudiantes');
  const total = document.getElementById('totalEstudiantes');

  lista.className = 'loading';
  lista.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Cargando estudiantes...';

  try {
    const estudiantes = await window.educacionApp.getEstudiantes();

    lista.innerHTML = estudiantes.map(est => {
      return `
        <div class="estudiante-item">
          <div class="estudiante-info">
            <h3>${est.nombre}</h3>
            <p><i class="fas fa-envelope"></i> ${est.correo}</p>
            <p><i class="fas fa-id-card"></i> Matrícula: ${est.matricula}</p>
            <p><i class="fas fa-language"></i> Nivel Inglés: ${est.nivel_ingles}</p>
          </div>

          <button class="delete-btn"
            onclick="eliminarEstudiante(${est.id_alumno}, &quot;${est.nombre}&quot;)"
            title="Eliminar ${est.nombre}">
            <i class="fas fa-trash"></i> Eliminar
          </button>
          <button class="btn-edit"
            onclick="abrirModalEditar(
              ${est.id_alumno},
              '${est.nombre}',
              '${est.correo}',
              '${est.matricula}',
              '${est.nivel_ingles}'
            )">
            <i class="fas fa-edit"></i> Editar
          </button>
        </div>
      `;
    }).join('');

    total.textContent = estudiantes.length || 0;

  } catch (error) {
    console.error('ERROR ESTUDIANTES:', error);
    lista.innerHTML =
      '<div class="error">Error cargando estudiantes</div>';
  }
}

/* ================================
   SELECT PROFESORES
================================ */
async function cargarProfesoresParaSelect() {
  try {
    const profesores = await window.educacionApp.getProfesores();
    const select = document.getElementById('profesorSelect');

    if (!select) return;

    select.innerHTML =
      '<option value="">Seleccionar profesor</option>' +
      profesores.map(p =>
        `<option value="${p.id_profesor}">${p.nombre}</option>`
      ).join('');

  } catch (error) {
    console.error('ERROR SELECT:', error);
  }
}

/* ================================
   SELECT PROFESORES PARA CURSO
================================ */
async function cargarProfesoresParaCurso() {
  try {
    const profesores = await window.educacionApp.getProfesores();
    const select = document.getElementById('cursoProfesorSelect');
    if (!select) return;
    select.innerHTML =
      '<option value="">Seleccionar profesor</option>' +
      profesores.map(p =>
        `<option value="${p.id_profesor}">${p.nombre}</option>`
      ).join('');
  } catch (error) {
    console.error('ERROR SELECT CURSO:', error);
  }
}

/* ================================
   CARGAR CURSOS
================================ */
async function cargarCursos() {
  const lista = document.getElementById('listaCursos');
  if (!lista) return;
  lista.className = 'loading';
  lista.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando cursos...';
  try {
    const cursos = await window.educacionApp.getCursos();
    const profesores = await window.educacionApp.getProfesores();
    
    // Crear un mapa de id_profesor -> nombre
    const profesorMap = {};
    profesores.forEach(p => {
      profesorMap[p.id_profesor] = p.nombre;
    });
    
    lista.innerHTML = cursos.map(c => `
      <div class="curso-item">
        <div class="curso-info">
          <h3>${c.nombre}</h3>
          <p>${c.descripcion || ''}</p>
          <p><strong>Nivel:</strong> ${c.nivel || ''}</p>
          <p><strong>Profesor:</strong> ${profesorMap[c.id_profesor] || 'Sin asignar'}</p>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('ERROR CURSOS:', error);
    lista.innerHTML = '<div class="error">Error cargando cursos</div>';
  }
}

/* ================================
   CREAR PROFESOR
================================ */
async function handleCreateProfesor(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombreProfesor').value;
  const correo = document.getElementById('correoProfesor').value;
  const contraseña = document.getElementById('contraseñaProfesor').value;
  const especialidad = document.getElementById('especialidadProfesor').value;

  try {
    await window.educacionApp.createProfesor({ nombre, correo, contraseña, especialidad });

    document.getElementById('formProfesor').reset();

    await cargarProfesores();
    await cargarProfesoresParaSelect();
    await cargarProfesoresParaCurso();

  } catch (error) {
    alert('Error: ' + error.message);
  }
}

/* ================================
   CREAR CURSO
================================ */
async function handleCreateCurso(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombreCurso').value;
  const descripcion = document.getElementById('descripcionCurso').value;
  const nivel = document.getElementById('nivelCurso').value;
  const id_profesor = document.getElementById('cursoProfesorSelect').value;

  try {
    if (!id_profesor) throw new Error('Selecciona un profesor');

    await window.educacionApp.createCurso({ nombre, descripcion, nivel, id_profesor });

    document.getElementById('formCurso').reset();
    
    // Recargar lista de cursos para mostrar el nuevo
    await cargarCursos();
    
    alert('Curso agregado');

  } catch (error) {
    alert('Error curso: ' + error.message);
  }
}

/* ================================
   CREAR ESTUDIANTE
================================ */
async function handleCreateEstudiante(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombreEstudiante').value;
  const correo = document.getElementById('correoEstudiante').value;
  const contraseña = document.getElementById('contraseñaEstudiante').value;
  const matricula = document.getElementById('matriculaEstudiante').value;
  const nivel_ingles = document.getElementById('nivelInglesEstudiante').value;

  try {
    await window.educacionApp.createEstudiante({
      nombre,
      correo,
      contraseña,
      matricula,
      nivel_ingles
    });

    document.getElementById('formEstudiante').reset();

    await cargarEstudiantes();

  } catch (error) {
    alert('Error: ' + error.message);
  }
}

/* ================================
   ELIMINAR PROFESOR
================================ */
// ✅ Modal de confirmación PERSONALIZADO
function mostrarConfirmacion(titulo, mensaje, callback) {
  const modalConfirm = document.createElement('div');
  modalConfirm.id = 'modalConfirm';
  modalConfirm.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10001;
  `;
  
  modalConfirm.innerHTML = `
    <div style="
      background: white;
      border-radius: 15px;
      padding: 30px;
      max-width: 400px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    ">
      <h3 style="color: #333; margin-bottom: 15px;">${titulo}</h3>
      <p style="color: #666; margin-bottom: 25px; font-size: 16px;">${mensaje}</p>
      <div style="display: flex; gap: 15px; justify-content: center;">
        <button id="btnConfirmSi" style="
          background: #e74c3c;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        ">Sí, Eliminar</button>
        <button id="btnConfirmNo" style="
          background: #f8f9fa;
          color: #666;
          border: 2px solid #dee2e6;
          padding: 12px 25px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        ">Cancelar</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modalConfirm);
  
  document.getElementById('btnConfirmSi').onclick = () => {
    document.body.removeChild(modalConfirm);
    callback(true);
  };
  
  document.getElementById('btnConfirmNo').onclick = () => {
    document.body.removeChild(modalConfirm);
    callback(false);
  };
}

// ✅ FUNCIÓN ELIMINAR PROFESOR
window.eliminarProfesor = async function(id, nombre) {
  console.log('pedido borrar profesor id=', id, 'nombre=', nombre);
  mostrarConfirmacion(
    'Eliminar Profesor',
    `¿Estás seguro de eliminar a <strong>${nombre}</strong>?`,
    async (confirmado) => {
      if (confirmado) {
        try {
          const fn = window.educacionApp.deleteProfesor || window.educacionApp.eliminarProfesor;
          if (typeof fn !== 'function') throw new Error('API de eliminación no disponible');
          await fn(id);
          await cargarProfesores();
          await cargarProfesoresParaSelect();
        } catch (error) {
          console.error('Error eliminando profesor:', error);
          alert('Error al eliminar profesor');
        }
      }
    }
  );
};

// ✅ FUNCIÓN ELIMINAR ESTUDIANTE
window.eliminarEstudiante = async function(id, nombre) {
  console.log('pedido borrar estudiante id=', id, 'nombre=', nombre);
  mostrarConfirmacion(
    'Eliminar Estudiante',
    `¿Estás seguro de eliminar a <strong>${nombre}</strong>?`,
    async (confirmado) => {
      if (confirmado) {
        try {
          // depending on contextBridge naming use deleteEstudiante or eliminarEstudiante
          const fn = window.educacionApp.deleteEstudiante || window.educacionApp.eliminarEstudiante;
          if (typeof fn !== 'function') throw new Error('API de eliminación no disponible');
          await fn(id);
          await cargarEstudiantes(); // esperar refresco
        } catch (error) {
          console.error('Error eliminando estudiante:', error);
          alert('Error al eliminar estudiante');
        }
      }
    }
  );
};

/* ================================
   MODAL EDITAR PROFESOR
================================ */
let modalProfesorAbierto = false;

window.abrirModalEditarProfesor = async function(id, nombre, correo, especialidad) {
  if (modalProfesorAbierto) return;
  modalProfesorAbierto = true;

  // Reset y llenar (la contraseña nunca se muestra por seguridad)
  getEl('formEditarProfesor').reset();
  getEl('editarIdProfesor').value = id;
  getEl('editarNombreProfesor').value = nombre;
  getEl('editarCorreoProfesor').value = correo;
  getEl('editarEspecialidadProfesor').value = especialidad;
  getEl('editarContraseñaProfesor').value = '';

  // Mostrar + focus
  getEl('modalEditarProfesor').style.display = 'flex';
  getEl('editarNombreProfesor').focus();
};

/* ================================
   SUBMIT EDITAR PROFESOR
================================ */
function setupModalProfesorForm() {
  const formEditar = document.getElementById('formEditarProfesor');

  if (!formEditar) return;

  formEditar.onsubmit = async function(e) {
    e.preventDefault();

    const submitBtn = formEditar.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';

    try {
      const id = document.getElementById('editarIdProfesor').value;
      const nombre = document.getElementById('editarNombreProfesor').value;
      const correo = document.getElementById('editarCorreoProfesor').value;
      const especialidad = document.getElementById('editarEspecialidadProfesor').value;
      const contraseña = document.getElementById('editarContraseñaProfesor').value;

      // armar cuerpo sólo con campos modificados; si no hay contraseña, no la enviamos
      const payload = { nombre, correo, especialidad };
      if (contraseña) payload.contraseña = contraseña;

      // usar la API ya definida o apuntar a ruta correcta (/api/profesores)
      // preferir método expuesto por el preload si está disponible
      console.log('actualizando profesor', id, payload);
      const updater = window.educacionApp.updateProfesor || window.educacionApp.actualizarProfesor;
      let response;
      if (typeof updater === 'function') {
        response = await updater(id, payload);
      } else {
        response = await fetch(
          `http://localhost:3000/api/profesores/${id}`,
          {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }
        );
      }

      // if we got a fetch Response object, check status
      if (response && typeof response.ok === 'boolean') {
        if (!response.ok) {
          let errMsg = 'Error servidor';
          try {
            const errJson = await response.json();
            if (errJson && errJson.message) errMsg = errJson.message;
          } catch (_) {}
          throw new Error(errMsg);
        }
      }
      // otherwise assume updater already threw on error or returned data

      await cargarProfesores();
      cerrarModalProfesor();

    } catch (error) {
      alert('Error: ' + error.message);
    }
    finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Cambios';
      modalProfesorAbierto = false;
    }
  };
}

/* ================================
   CERRAR MODAL PROFESOR
================================ */
window.cerrarModalProfesor = function() {
  document.getElementById('modalEditarProfesor').style.display = 'none';
  modalProfesorAbierto = false;
};

// ESC / CLICK FUERA
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalProfesorAbierto)
    cerrarModalProfesor();
});

document.getElementById('modalEditarProfesor')
  ?.addEventListener('click', e => {
    if (e.target.id === 'modalEditarProfesor')
      cerrarModalProfesor();
  });

/* ================================
   MODAL EDITAR ESTUDIANTE
================================ */
let modalAbierto = false;

function getEl(id) {
  return document.getElementById(id);
}

window.abrirModalEditar = async function(id, nombre, correo, matricula, nivel_ingles) {
  if (modalAbierto) return;
  modalAbierto = true;

  // Reset y llenar
  getEl('formEditarEstudiante').reset();
  getEl('editarId').value = id;
  getEl('editarNombre').value = nombre;
  getEl('editarCorreo').value = correo;
  getEl('editarMatricula').value = matricula;
  getEl('editarNivelIngles').value = nivel_ingles;

  // Mostrar + focus
  getEl('modalEditar').style.display = 'flex';
  getEl('editarNombre').focus();
};

/* ================================
   SUBMIT EDITAR ESTUDIANTE
================================ */
function setupModalForm() {
  const formEditar = document.getElementById('formEditarEstudiante');

  if (!formEditar) return;

  formEditar.onsubmit = async function(e) {
    e.preventDefault();

    const submitBtn = formEditar.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';

    try {
      const id = document.getElementById('editarId').value;
      const nombre = document.getElementById('editarNombre').value;
      const correo = document.getElementById('editarCorreo').value;
      const matricula = document.getElementById('editarMatricula').value;
      const nivel_ingles = document.getElementById('editarNivelIngles').value;
      const contraseña = document.getElementById('editarContraseña').value;

      const response = await fetch(
        `http://localhost:3000/api/estudiantes/${id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nombre,
            correo,
            matricula,
            nivel_ingles,
            contraseña
          })
        }
      );

      if (!response.ok)
        throw new Error('Error servidor');

      await cargarEstudiantes();
      cerrarModal();

    } catch (error) {
      alert('Error: ' + error.message);
    }
    finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Cambios';
      modalAbierto = false;
    }
  };
}

/* ================================
   CERRAR MODAL
================================ */
window.cerrarModal = function() {
  document.getElementById('modalEditar').style.display = 'none';
  modalAbierto = false;
};

/* ESC / CLICK FUERA */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalAbierto)
    cerrarModal();
});

document.getElementById('modalEditar')
  ?.addEventListener('click', e => {
    if (e.target.id === 'modalEditar')
      cerrarModal();
  });