// src/container.js

import { PersonRepositoryPG } from "./feature/personManagement/infrastructure/PersonRepository.js";
import { PersonUseCases } from "./feature/personManagement/usecases/personaUseCases.js";
import { PersonController } from "./feature/personManagement/infrastructure/API/PersonController.js";

class Container {
  constructor() {
    this.dependencies = {};
  }

  // Registrar una dependencia
  register(name, dependency) {
    this.dependencies[name] = dependency;
  }

  // Resolver una dependencia
  resolve(name) {
    return this.dependencies[name];
  }
}

// Construye el contenedor con la instancia db ya conectada
export function buildContainer(db) {
  const container = new Container();

  const personaRepo = new PersonRepositoryPG(db);
  const personaUseCases = new PersonUseCases(personaRepo);
  const personaController = new PersonController(personaUseCases);

  container.register("personaRepo", personaRepo);
  container.register("personaUseCases", personaUseCases);
  container.register("personaController", personaController);

  return container;
}