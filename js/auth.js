// ============================================
// SISTEMA DE AUTENTICACIÃ“N
// ============================================

// Clave para localStorage
const AUTH_KEY = 'agro_user';
const USERS_KEY = 'agro_users';

// ============================================
// FUNCIONES DE AUTENTICACIÃ“N
// ============================================

// Obtener usuario actual
function obtenerUsuarioActual() {
    const userJson = localStorage.getItem(AUTH_KEY);
    return userJson ? JSON.parse(userJson) : null;
}

// Obtener todos los usuarios registrados
function obtenerUsuarios() {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
}

// Guardar usuarios
function guardarUsuarios(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Verificar si el usuario estÃ¡ logueado
function estaLogueado() {
    return obtenerUsuarioActual() !== null;
}

// Registrar nuevo usuario
function registrarUsuario(datos) {
    const { nombre, email, telefono, direccion, password } = datos;

    // Validaciones
    if (!nombre || !email || !telefono || !password) {
        return { success: false, message: 'Todos los campos son obligatorios' };
    }

    if (!validateEmail(email)) {
        return { success: false, message: 'Email invÃ¡lido' };
    }

    if (!validatePhone(telefono)) {
        return { success: false, message: 'TelÃ©fono invÃ¡lido (debe tener 9 dÃ­gitos)' };
    }

    if (password.length < 6) {
        return { success: false, message: 'La contraseÃ±a debe tener al menos 6 caracteres' };
    }

    // Verificar si el email ya existe
    const usuarios = obtenerUsuarios();
    if (usuarios.find(u => u.email === email)) {
        return { success: false, message: 'El email ya estÃ¡ registrado' };
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        id: Date.now(),
        nombre,
        email,
        telefono,
        direccion: direccion || '',
        password, // En producciÃ³n, esto deberÃ­a estar hasheado
        fechaRegistro: new Date().toISOString()
    };

    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    // Auto-login despuÃ©s del registro
    const { password: _, ...userSinPassword } = nuevoUsuario;
    localStorage.setItem(AUTH_KEY, JSON.stringify(userSinPassword));

    return { success: true, message: 'Registro exitoso', user: userSinPassword };
}

// Iniciar sesiÃ³n
function iniciarSesion(email, password) {
    // Validaciones
    if (!email || !password) {
        return { success: false, message: 'Email y contraseÃ±a son obligatorios' };
    }

    const usuarios = obtenerUsuarios();
    const usuario = usuarios.find(u => u.email === email && u.password === password);

    if (!usuario) {
        return { success: false, message: 'Email o contraseÃ±a incorrectos' };
    }

    // Guardar sesiÃ³n (sin password)
    const { password: _, ...userSinPassword } = usuario;
    localStorage.setItem(AUTH_KEY, JSON.stringify(userSinPassword));

    return { success: true, message: 'Inicio de sesiÃ³n exitoso', user: userSinPassword };
}

// Cerrar sesiÃ³n
function cerrarSesion() {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'index.html';
}

// Actualizar datos del usuario
function actualizarUsuario(datos) {
    const usuarioActual = obtenerUsuarioActual();
    if (!usuarioActual) {
        return { success: false, message: 'No hay sesiÃ³n activa' };
    }

    const usuarios = obtenerUsuarios();
    const index = usuarios.findIndex(u => u.id === usuarioActual.id);

    if (index === -1) {
        return { success: false, message: 'Usuario no encontrado' };
    }

    // Actualizar datos
    usuarios[index] = { ...usuarios[index], ...datos };
    guardarUsuarios(usuarios);

    // Actualizar sesiÃ³n
    const { password: _, ...userSinPassword } = usuarios[index];
    localStorage.setItem(AUTH_KEY, JSON.stringify(userSinPassword));

    return { success: true, message: 'Datos actualizados correctamente', user: userSinPassword };
}

// ============================================
// MANEJO DE FORMULARIOS
// ============================================

// Inicializar formulario de login
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const resultado = iniciarSesion(email, password);

        if (resultado.success) {
            showNotification(resultado.message, 'success');
            setTimeout(() => {
                const redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
                window.location.href = redirect;
            }, 1000);
        } else {
            showNotification(resultado.message, 'error');
        }
    });
}

// Inicializar formulario de registro
function initRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const datos = {
            nombre: document.getElementById('registerNombre').value,
            email: document.getElementById('registerEmail').value,
            telefono: document.getElementById('registerTelefono').value,
            direccion: document.getElementById('registerDireccion').value,
            password: document.getElementById('registerPassword').value
        };

        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        if (datos.password !== confirmPassword) {
            showNotification('Las contraseÃ±as no coinciden', 'error');
            return;
        }

        const resultado = registrarUsuario(datos);

        if (resultado.success) {
            showNotification(resultado.message, 'success');
            setTimeout(() => {
                const redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
                window.location.href = redirect;
            }, 1000);
        } else {
            showNotification(resultado.message, 'error');
        }
    });
}

// Toggle entre login y registro
function toggleAuthForm() {
    console.log('toggleAuthForm llamada');
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');

    console.log('loginSection:', loginSection);
    console.log('registerSection:', registerSection);

    if (loginSection && registerSection) {
        // Alternar la clase 'active' entre las dos secciones
        if (loginSection.classList.contains('active')) {
            console.log('Mostrando registro');
            loginSection.classList.remove('active');
            registerSection.classList.add('active');
        } else {
            console.log('Mostrando login');
            registerSection.classList.remove('active');
            loginSection.classList.add('active');
        }
    }
}

// ============================================
// PROTECCIÃ“N DE RUTAS
// ============================================

// Verificar autenticaciÃ³n en pÃ¡ginas protegidas
function verificarAutenticacion(redirectToLogin = true) {
    if (!estaLogueado() && redirectToLogin) {
        const currentPage = window.location.pathname.split('/').pop();
        window.location.href = `login.html?redirect=${currentPage}`;
        return false;
    }
    return true;
}

// Actualizar UI segÃºn estado de autenticaciÃ³n
function actualizarUIAutenticacion() {
    const usuario = obtenerUsuarioActual();
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');

    if (usuario) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'block';
        if (userName) userName.textContent = usuario.nombre;
    } else {
        if (loginBtn) loginBtn.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
    }
}

// Inicializar autenticaciÃ³n al cargar la pÃ¡gina
document.addEventListener('DOMContentLoaded', function () {
    actualizarUIAutenticacion();
    initLoginForm();
    initRegisterForm();
});

