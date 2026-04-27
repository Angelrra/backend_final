# Lomitos - Sistema de Gestión y Pedidos

## ¿Para qué sirve este sitio?

El sitio tiene como objetivo principal digitalizar el negocio de venta de comida, ofreciendo dos perspectivas:
1. **Para los clientes:** Una interfaz atractiva y moderna (estilo *glassmorphism* y animaciones premium) donde pueden ver el menú, las categorías de productos (Lomitos, Bebidas, etc.) y sus precios.
2. **Para los administradores:** Un **Panel de Control (Admin Dashboard)** seguro y protegido con autenticación, desde donde el dueño del negocio puede:
   - Crear, editar y eliminar productos (CRUD).
   - Administrar las categorías del menú.
   - Gestionar usuarios administradores.
   - Filtrar y buscar productos en tiempo real.

## Tecnologías Utilizadas


### Backend (Servidor)
- **Node.js** + **Express.js**: Para la creación de la API RESTful.
- **MongoDB** + **Mongoose**: Base de datos NoSQL para almacenar productos, categorías y usuarios.
- **JWT (JSON Web Tokens)** + **Bcrypt**: Para la encriptación de contraseñas y autenticación segura de administradores.
- **Multer**: Para el manejo y subida de imágenes de los productos (si aplica).

## Estructura del Proyecto


- `/backend`: Contiene todo el código del Servidor (Node.js/Express).

## Instrucciones para Ejecutar Localmente

### 1. Clonar el repositorio y configurar variables de entorno
Asegúrate de tener un archivo `.env` en la carpeta `/backend` con la 
ARCHIVO ENV
PORT=5000
MONGO_URI=mongodb://localhost:27017/lomitos
JWT_SECRET=supersecret123


TOKEN: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZWU0YzhiMGU1MTkxZGZmYzg3ZmJjZSIsImlhdCI6MTc3NzI1MDI0MSwiZXhwIjoxNzc5ODQyMjQxfQ.Pej7w44Hpx73mjAFDcIDGSW8tleWnJsmXnySDeIndMY

### 2. Levantar el Backend (Servidor)
Abre una terminal, navega a la carpeta del backend e instala las dependencias:
```bash
cd backend
npm install
```
Luego inicia el servidor en modo desarrollo:
```bash
npm run dev
```
*(El servidor correrá por defecto en `http://localhost:5000`)*

### 3. Levantar el Frontend (Cliente)
Abre otra terminal, navega a la raíz del proyecto e instala las dependencias:
```bash
npm install
```
Luego inicia la aplicación de React:
```bash
npm run dev
```
*(El frontend correrá en la ruta proporcionada por Vite, generalmente `http://localhost:5173`)*

## Funcionalidades Principales implementadas
- ✅ Panel de Administración protegido por token.
- ✅ Gestión de Productos (Crear, Leer, Actualizar, Eliminar).
- ✅ Gestión de Categorías.
- ✅ Buscador en vivo y filtros por categoría en el Dashboard.
- ✅ Autenticación de usuarios (Registro y Login).
- ✅ Diseño Responsive y Premium con Glassmorphism.

## Pruebas de API con Thunder Client (Endpoints)

Si deseas probar el backend directamente usando **Thunder Client** o **Postman**, aquí tienes las rutas disponibles. Recuerda que la URL base es `http://localhost:5000/api`.

👤 Usuarios (`/api/users`)
- **POST** `/users/register` - Crear un nuevo usuario (Cuerpo JSON: `name`, `email`, `password`, `phone`, `role`).
- **POST** `/users/login` - Iniciar sesión (Cuerpo JSON: `email`, `password`). Retorna el Token.
- **GET** `/users` - Obtener todos los usuarios **[Protegida]**.
- **GET** `/users/:id` - Obtener un usuario por ID **[Protegida]**.
- **PUT** `/users/:id` - Actualizar un usuario **[Protegida]**.
- **DELETE** `/users/:id` - Eliminar un usuario **[Protegida]**.

🏷️ Categorías (`/api/categories`)
- **GET** `/categories` - Obtener todas las categorías (Pública).
- **GET** `/categories/:id` - Obtener una categoría específica (Pública).
- **POST** `/categories` - Crear una categoría (Cuerpo JSON: `name`, `description`, `icon`) **[Protegida]**.
- **PUT** `/categories/:id` - Actualizar categoría **[Protegida]**.
- **DELETE** `/categories/:id` - Eliminar categoría **[Protegida]**.

🍔 Productos (`/api/products`)
- **GET** `/products` - Obtener todos los productos (Pública).
- **GET** `/products/:id` - Obtener un producto específico (Pública).
- **POST** `/products` - Crear un producto (Cuerpo `multipart/form-data` o JSON: `name`, `description`, `price`, `category`, `image`) **[Protegida]**.
- **PUT** `/products/:id` - Actualizar producto **[Protegida]**.
- **DELETE** `/products/:id` - Eliminar producto **[Protegida]**.

## 🛠️ Cómo probar los CRUD desde Thunder Client (Paso a Paso)

Para hacer estas pruebas, asegúrate de que el servidor backend esté corriendo (`npm run dev` en la carpeta `backend`).

### 1. Iniciar Sesión (Login) y obtener el Token
1. En Thunder Client, crea un **New Request**.
2. Método: **POST**. URL: `http://localhost:5000/api/users/login`
3. Ve a la pestaña **Body** -> **JSON** y pon tus credenciales:
   ```json
   {
     "email": "admin@lomitos.com",
     "password": "admin123"
   }
   ```
4. Haz clic en **Send**. En la respuesta verás tus datos y un campo llamado `token`. **Copia el valor del token** (sin las comillas).

TOKEN: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZWU0YzhiMGU1MTkxZGZmYzg3ZmJjZSIsImlhdCI6MTc3NzI1MDI0MSwiZXhwIjoxNzc5ODQyMjQxfQ.Pej7w44Hpx73mjAFDcIDGSW8tleWnJsmXnySDeIndMY

### 2. Cómo usar el Token para rutas protegidas
Para cualquier ruta que modifique la base de datos (Crear, Editar, Eliminar) necesitas usar el token:
1. En tu petición de Thunder Client, ve a la pestaña **Auth**.
2. Selecciona **Bearer Token** en el menú desplegable.
3. Pega el token que copiaste en el paso anterior.

### 3. Consultar Usuarios
- **Listar todos:** Crea una petición **GET** a `http://localhost:5000/api/users`. (Recuerda poner el Token en la pestaña Auth).
- **Crear uno nuevo:** Crea petición **POST** a `http://localhost:5000/api/users/register` con el Body JSON de creación (no requiere token).

### 4. Consultar Categorías
- **Listar todas:** Petición **GET** a `http://localhost:5000/api/categories`. (Es pública, le das a Send y listo).
- **Crear categoría:** Petición **POST** a `http://localhost:5000/api/categories`. **¡Requiere Token!**
  * Ve a **Body** -> **JSON**:
  ```json
  {
    "name": "Pizzas",
    "description": "Pizzas a la piedra",
    "icon": "pizza"
  }
  ```

### 5. Consultar Productos
- **Listar todos:** Petición **GET** a `http://localhost:5000/api/products`.
- **Crear un producto:** Petición **POST** a `http://localhost:5000/api/products`. **¡Requiere Token!**
  * Ve a **Body** -> **JSON**:
  ```json
  {
    "name": "Lomito Completo",
    "description": "Lomo, jamón, queso, huevo, tomate y lechuga",
    "price": 4500,
    "category": "ID_DE_LA_CATEGORIA_AQUI" 
  }
  ```
  *(Nota: en el campo `category` debes pegar el `_id` de una categoría que hayas obtenido en el paso 4).*
