const container = document.getElementById('container');
const RegistrarseBtn = document.getElementById('Registrarse');
const AccederBtn = document.getElementById('Acceder');

// Toggle panels
if (RegistrarseBtn) RegistrarseBtn.addEventListener('click', () => {
    container.classList.add('active');
});

if (AccederBtn) AccederBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

// Sign-in form handling
const signinForm = document.getElementById('signinForm');
if (signinForm) {
    signinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('signinEmail')?.value?.trim();
        const password = document.getElementById('signinPassword')?.value?.trim();

        if (!email || !password) {
            alert('Por favor completa email y contraseña');
            return;
        }

        try {
            console.log('Enviando login:', { email, password });
            const response = await fetch('http://localhost:3000/api/profesores/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    correo: email,
                    contraseña: password
                })
            });

            console.log('Respuesta status:', response.status);
            const responseText = await response.text();
            console.log('Respuesta texto (primeros 200 chars):', responseText.substring(0, 200));

            if (!response.ok) {
                let errorData;
                try {
                    errorData = JSON.parse(responseText);
                } catch (e) {
                    console.error('No se pudo parsear error response:', e);
                    errorData = { message: 'Error del servidor (respuesta no JSON)' };
                }
                throw new Error(errorData.message || 'Error al iniciar sesión');
            }

            let data;
            try {
                data = JSON.parse(responseText);
            } catch (e) {
                console.error('Error parseando JSON respuesta:', e);
                throw new Error('Respuesta del servidor inválida');
            }

            console.log('Login exitoso:', data.profesor);
            sessionStorage.setItem('profesor', JSON.stringify(data.profesor));
            window.location.href = 'index.html';
        } catch (err) {
            console.error('Login error:', err);
            alert('Error: ' + err.message);
        }
    });
}

// Optional: Sign-up basic handling (client-side placeholder)
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Registro demo: ahora puedes iniciar sesión con los datos ingresados');
        container.classList.remove('active');
    });
}