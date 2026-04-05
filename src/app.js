// src/app.js

import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv"; // Importamos dotenv para cargar las variables de entorno
import { buildContainer } from "./container.js";  // Importamos el contenedor de dependencias
import { personRoutes } from "./feature/personManagement/infrastructure/API/PersonRoutes.js";  // Rutas de persona
import { Bd } from "./shared/DataBase/bd.js";  // Importamos la clase Bd

// Cargamos las variables de entorno del archivo .env
dotenv.config();

const app = express();
const port = 3000;

// Inicializar la conexión a la base de datos con las variables de entorno
const db = new Bd({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Función para iniciar el servidor después de que la base de datos se haya conectado correctamente
async function startServer() {
  try {
    // Intentamos conectar a la base de datos
    await db.connect(); // Esto asegura que la base de datos esté lista
    await db.initialize(); // Crea las tablas si no existen

    // Construimos el contenedor con el db ya conectado
    const container = buildContainer(db);
    const personaController = container.resolve("personaController");

    // Middleware para parsear el cuerpo de la solicitud
    app.use(bodyParser.json());

    // Usar las rutas definidas
    app.use(personRoutes(personaController));

    // Iniciar el servidor
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    // Si ocurre un error al conectar a la base de datos, no iniciamos el servidor
    console.error("Error connecting to the database:", error);
    process.exit(1);  // Salimos del proceso con un código de error
  }
}

// Llamamos a la función para iniciar el servidor
startServer();