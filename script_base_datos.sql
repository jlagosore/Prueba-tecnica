--Creación de la base de datos
CREATE DATABASE IF NOT EXISTS PruebaTecnicaDB;
USE PruebaTecnicaDB;

--Tabla Roles 
CREATE TABLE Roles (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL
);

--Tabla Usuarios
CREATE TABLE Usuarios (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE, 
    RolId INT NOT NULL,
    FOREIGN KEY (RolId) REFERENCES Roles(Id) ON DELETE RESTRICT
);

--Tabla Variables
CREATE TABLE Variables (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Valor VARCHAR(255) NOT NULL,
    Tipo ENUM('texto', 'numérico', 'booleano') NOT NULL 
);

INSERT INTO Roles (Nombre) VALUES 
('Administrador'), 
('Editor'), 
('Visualizador');

INSERT INTO Usuarios (Nombre, Email, RolId) VALUES 
('Usuario Admin', 'admin@empresa.com', 1),
('Usuario Prueba', 'prueba@empresa.com', 2);

INSERT INTO Variables (Nombre, Valor, Tipo) VALUES 
('TituloSitio', 'Mi Aplicación Full-Stack', 'texto'),
('MaximoIntentosLogin', '5', 'numérico'),
('MantenimientoActivo', 'false', 'booleano');

ALTER USER 'root'@'localhost' IDENTIFIED BY 'clave_prueba_123';
FLUSH PRIVILEGES;
