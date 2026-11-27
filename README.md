# Actividad 4: Sistema de Gestión de Productos (MERN/MEVN Stack)

Aplicación web RESTful desarrollada con Node.js, Express, MongoDB Atlas y Mongoose. Incluye un sistema de autenticación de usuarios mediante JSON Web Tokens (JWT) con hashing de contraseñas mediante `bcryptjs`, un CRUD completo de productos con interfaz web dinámica (JavaScript ES6+, Fetch API), suite de pruebas unitarias/integración automatizadas con Jest y pipeline CI/CD integrado con GitHub Actions y Render.

---

## 🚀 Características principales

* **Autenticación y Seguridad:** Registro e inicio de sesión de usuarios con contraseñas encriptadas (`bcryptjs`) y autorización de rutas mediante middleware JWT (`jsonwebtoken`).
* **CRUD de Productos:** Creación, lectura, actualización y eliminación de productos vinculados al usuario autenticado.
* **Frontend Integrado:** Interfaz amigable en HTML5, CSS3 y JavaScript vanilla para interactuar con la API REST.
* **Base de Datos Persistente:** Modelado de datos relacional/documental usando Schemas de Mongoose en MongoDB Atlas.
* **Suite de Pruebas:** Pruebas automatizadas de controladores y endpoints de autenticación y productos mediante Jest y Supertest.
* **Integración y Despliegue Continuo (CI/CD):** Workflow en GitHub Actions (`.github/workflows/ci-cd.yml`) que valida pruebas y dispara el despliegue automatizado hacia Render.

---

## 🛠️ Tecnologías utilizadas

* **Backend:** Node.js, Express.js
* **Base de Datos:** MongoDB Atlas, Mongoose
* **Autenticación:** JSON Web Token (JWT), `bcryptjs`
* **Testing:** Jest, Supertest
* **Frontend:** HTML5, CSS3, JavaScript ES6+
* **DevOps / CI/CD:** GitHub Actions, GitHub Secrets, Render

---

## 📁 Estructura del proyecto

```text
actividad_4_dfsk/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── public/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── products.html
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── auth.test.js
│   └── product.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Requisitos previos

* Node.js v18+ o v20+
* Cuenta activa en MongoDB Atlas
* Git instalado en la máquina local

---

## 💻 Instalación y configuración local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/alovillagar24/actividad_4_dfsk.git
   cd actividad_4_dfsk
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://<usuario>:<password>@cluster0.xxx.mongodb.net/gestion_productos
   JWT_SECRET=tu_clave_secreta_jwt_super_segura
   ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm start
   ```
   Accede a la aplicación en el navegador ingresando a `http://localhost:3000`.

---

## 🧪 Ejecución de pruebas

El proyecto cuenta con suites de pruebas unitarias e integración para verificar endpoints de autenticación y lógica CRUD.

```bash
# Ejecutar todas las pruebas con Jest
npm test
```

---

## 🔄 Pipeline de CI/CD

El proyecto incluye un flujo de trabajo configurado en `.github/workflows/ci-cd.yml` que ejecuta los siguientes pasos:

1. **Test Job:** Se dispara ante eventos de `push` y `pull_request` en la rama `main`. Configura Node.js, instala dependencias de manera limpia (`npm ci`) y ejecuta la suite de pruebas (`npm test`).
2. **Deploy Job:** Si las pruebas pasan con éxito y el evento es un `push` a la rama `main`, realiza una petición POST hacia el Webhook de despliegue configurado en Render (`RENDER_DEPLOY_HOOK_URL`).

---

## 📌 Endpoints de la API REST

### Autenticación (`/api/auth`)
* `POST /api/auth/register` — Registro de nuevo usuario.
* `POST /api/auth/login` — Inicio de sesión y obtención de token JWT.

### Productos (`/api/products`) — *Rutas protegidas por token Bearer*
* `GET /api/products` — Obtener lista de productos.
* `GET /api/products/:id` — Obtener detalle de un producto por ID.
* `POST /api/products` — Crear un producto nuevo.
* `PUT /api/products/:id` — Actualizar un producto existente.
* `DELETE /api/products/:id` — Eliminar un producto por ID.