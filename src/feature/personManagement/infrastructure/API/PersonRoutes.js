// src/infrastructure/http/person-routes.js

import express from "express";

export const personRoutes = (personaController) => {
  const router = express.Router();

  // Rutas CRUD para manejar personas
  router.post("/persons", personaController.createPerson);  // Crear persona
  router.get("/persons/:id", personaController.getPerson);  // Obtener persona por ID
  router.get("/persons", personaController.getAllPersons);  // Obtener todas las personas
  router.put("/persons/:id", personaController.updatePerson);  // Actualizar persona
  router.delete("/persons/:id", personaController.deletePerson);  // Eliminar persona

  return router;
};