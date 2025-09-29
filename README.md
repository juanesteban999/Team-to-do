TEAM-TO-DO

Este proyecto es una aplicación de gestión de tareas desarrollada con React y Vite, que incluye un sistema de autenticación, manejo de estado global con Context API, persistencia de datos en el navegador mediante LocalStorage, y estilos personalizados con TailwindCSS.

La aplicación permite a los usuarios iniciar sesión, crear, buscar y eliminar tareas de manera sencilla, manteniendo los datos incluso después de cerrar el navegador.

🚀 Tecnologías utilizadas

React – Librería principal para la construcción de interfaces.

Vite – Herramienta de desarrollo rápida y ligera.

TailwindCSS – Framework de estilos para diseño responsivo.

Context API – Manejo de estado global.

LocalStorage – Almacenamiento local en el navegador.

📂 Estructura del proyecto

components/ → Contiene los componentes principales como Login, TaskForm, TaskList, TaskItem, SearchBar, Loading y EmptyState.

context/ → Define el AuthContext, encargado del manejo de la autenticación.

hooks/ → Incluye el hook personalizado useLocalStorage para persistir datos.

styles/ → Contiene los estilos globales de la aplicación.

PrivateRoute.jsx → Manejo de rutas privadas y autenticación.

App.jsx y main.jsx → Archivos base de la aplicación.

Instalación y ejecución

Clonar el repositorio:

git clone https://github.com/tuusuario/Trabajo-Yeison-main.git
cd Trabajo-Yeison-main


Instalar dependencias:

npm install


Ejecutar en modo desarrollo:

npm run dev


Compilar para producción:

npm run build

🔑 Funcionalidades principales

Inicio de sesión con rutas privadas.

Creación, búsqueda y eliminación de tareas.

Persistencia de datos con almacenamiento local.

Interfaz responsiva y moderna con TailwindCSS.

Manejo de estado global con Context API.

👨‍💻 Autor

Proyecto realizado por Andres Felipe Copete Palacios y Juan Mendez
