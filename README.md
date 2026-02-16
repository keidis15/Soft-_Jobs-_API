## 🚀 Soft Jobs API - JWT Authentication
Este proyecto es una API REST desarrollada con Node.js, Express y PostgreSQL para la plataforma "Soft Jobs". Permite el registro de usuarios, autenticación mediante JWT (JSON Web Tokens) y gestión de perfiles con contraseñas encriptadas.

## 🛠️ Tecnologías utilizadas
Backend: Node.js, Express.
Base de Datos: PostgreSQL (Librería pg).
Seguridad: JSON Web Tokens (JWT), Bcryptjs.
Variables de Entorno: Dotenv.Middleware: Cors, Morgan (o tu Logger personalizado).

## 📋 Requisitos Previos
PostgreSQL: Tener instalada una instancia de la base de datos.Node.js: Versión 18 o superior.Base de Datos: Crear una base de datos llamada softjobs y ejecutar el script SQL proporcionado en el desafío para crear la tabla usuarios.

## ⚙️ Instalación
-Clona el repositorio.
-Navega a la carpeta del servidor:
 Bash cd server
-Instala las dependencias: Bash npm install
-Configura tus variables de entorno en un archivo .env:
Fragmento de códigoPORT=3000
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_DATABASE=softjobs
JWT_SECRET=tu_llave_secreta_super_segura


## 🚀 Ejecución
Para iniciar el servidor en modo desarrollo con Nodemon: Bash npm run dev
El servidor estará disponible en: http://localhost:3000


## 🧪 Pruebas con Thunder Client / Postman1.
 Registro de Usuario (POST /usuarios)Envía un JSON con los siguientes 
 campos:JSON{
  "email": "ejemplo@correo.com",
  "password": "123",
  "rol": "Full Stack Developer",
  "lenguage": "JavaScript"
}
2. Login (POST /login)Tras el registro, inicia sesión para obtener el token:
JSON{
  "email": "ejemplo@correo.com",
  "password": "123"
}
3. Perfil de Usuario (GET /usuarios)Para esta ruta, debes incluir el token obtenido en el login dentro de los Headers:Key: AuthorizationValue: Bearer <TU_TOKEN_AQUÍ>

## 🛡️ Seguridad y Buenas PrácticasEncriptación:
 Las contraseñas se almacenan mediante el hashing de bcryptjs.
 Validación de Tokens: Se utiliza un middleware para proteger las rutas privadas.
 Logs: Cada petición es registrada en la consola para auditoría.
 Manejo de Errores: Implementado un middleware global para capturar y responder errores de forma estandarizada.