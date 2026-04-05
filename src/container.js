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

// Crear una instancia del contenedor
const container = new Container();

// Registrar todas las dependencias en el contenedor
container.register("personaRepo", new PersonRepositoryPG(container.resolve("pool")));
container.register("personaUseCases", new PersonUseCases(container.resolve("personaRepo")));
container.register("personaController", new PersonController(container.resolve("personaUseCases")));

export default container;