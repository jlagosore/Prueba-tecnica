Prueba Técnica Full-Stack - Sistema de Mantenedores
Este proyecto es una aplicación web Full-Stack que incluye mantenedores (CRUD completo) para la gestión de Usuarios, Roles y Variables de Sistema.

🛠️ Tecnologías Utilizadas
Frontend: Angular (Standalone Components, TypeScript, HTML, CSS, Bootstrap).

Backend: .NET Core / ASP.NET (C#).

Base de Datos: MariaDB.

📋 Requisitos Previos
Instalaciones necesarias:

.NET SDK (Compatible con la versión del proyecto).

Node.js y npm (Versión 18 o superior).

Angular CLI (npm install -g @angular/cli).

Servidor de base de datos MariaDB.

⚙️ Configuración y Ejecución
1. Base de Datos (MariaDB)
Abrir un gestor de base de datos para conectar al servidor MariaDB local.

Ejecutar el script SQL proporcionado en el archivo script_base_datos.sql incluido en la raíz de este proyecto. Esto creará la base de datos PruebaTecnicaDB y las tablas con sus relaciones y datos de prueba.

2. Backend (.NET)
Abrir una terminal y navegar hasta la carpeta del proyecto Backend.

Restaurar las dependencias ejecutando:

Bash
dotnet restore

Levantar la API con el comando:

Bash
dotnet run


3. Frontend (Angular)
Abrir una nueva terminal y navegar hasta la carpeta del proyecto Frontend.

Instalar los módulos de Node necesarios:

Bash
npm install
Levantar el servidor de desarrollo:

Bash
ng serve -o
