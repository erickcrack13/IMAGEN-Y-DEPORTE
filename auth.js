document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showLoginLink = document.getElementById('showLogin');
    const showRegisterLink = document.getElementById('showRegister');
    const logoutBtn = document.getElementById('logoutBtn');

    // Lógica para alternar entre formularios de login y registro
    if (showRegisterLink && showLoginLink) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        });

        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
        });
    }

    // Lógica para simular el inicio de sesión
    if (loginForm) {
        document.getElementById('loginBtn').addEventListener('click', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            // En un caso real, aquí validarías usuario y contraseña en un servidor
            localStorage.setItem('currentUser', email);
            alert('¡Inicio de sesión exitoso!');
            window.location.href = 'perfil.html';
        });
    }

    // Lógica para simular el registro
    if (registerForm) {
        document.getElementById('registerBtn').addEventListener('click', (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            // En un caso real, enviarías estos datos a un servidor para crear el usuario
            localStorage.setItem('currentUser', name);
            alert('¡Registro exitoso! Por favor, inicia sesión.');
            window.location.href = 'login.html';
        });
    }

    // Lógica para cerrar sesión
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            alert('Sesión cerrada.');
            window.location.href = 'index.html';
        });
    }

    // Lógica para actualizar el botón de login en el index.html
    const loginButtonContainer = document.getElementById('loginButtonContainer');
    if (loginButtonContainer) {
        const user = localStorage.getItem('currentUser');
        if (user) {
            loginButtonContainer.innerHTML = `<a href="perfil.html" class="user-info">Hola, ${user}</a>`;
        } else {
            loginButtonContainer.innerHTML = `<a href="login.html" class="user-info">Login</a>`;
        }
    }
});
// Importa las librerías necesarias
const express = require('express');
const mysql = require('mysql');
const cors = require('cors'); // Permite que el frontend se comunique con el backend

const app = express();
const PORT = 3000;

// Middleware para procesar JSON y habilitar CORS
app.use(express.json());
app.use(cors());

// Configuración de la base de datos
const db = mysql.createConnection({
    host: 'localhost',      // Dirección de tu servidor de base de datos
    user: 'root',           // Tu usuario de MySQL
    password: 'tu_contraseña', // Tu contraseña de MySQL
    database: 'uniformes'   // El nombre de la base de datos que creaste
});

// Conectar a la base de datos
db.connect(err => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conexión a la base de datos MySQL exitosa.');
});

// ====================== RUTAS DE LA API ======================

// Ruta para obtener todos los productos
app.get('/api/productos', (req, res) => {
    const sql = 'SELECT * FROM productos';
    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).send('Error al obtener los productos');
            return;
        }
        res.json(result); // Envía los productos en formato JSON
    });
});

// Ruta para guardar un nuevo pedido
app.post('/api/pedidos', (req, res) => {
    const { total, estado, items } = req.body; // Recibe los datos del pedido desde el frontend
    
    // Aquí iría la lógica para guardar el pedido en la tabla `pedidos` y los items en `items_pedido`
    console.log('Nuevo pedido recibido:', req.body);
    res.status(201).send('Pedido guardado con éxito.');
});


// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});