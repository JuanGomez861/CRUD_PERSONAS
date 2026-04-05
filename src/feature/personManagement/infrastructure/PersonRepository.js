// src/infrastructure/persona/PersonaRepositoryPG.js

import { IPersonRepository } from "../domain/IPersonRepository.js";

export class PersonRepositoryPG extends IPersonRepository {
  constructor(pool) {
    super();
    this.pool = pool; // Pool de conexiones a la base de datos
  }

  // Crea una persona en la base de datos
  async create(person) {
    throw new Error("Method not implemented");
  }

  // Encuentra una persona por su ID
  async findById(id) {
    throw new Error("Method not implemented");
  }

  // Obtiene todas las personas
  async findAll() {
    throw new Error("Method not implemented");
  }

  // Actualiza los datos de una persona por su ID
  async update(id, person) {
    throw new Error("Method not implemented");
  }

  // Elimina una persona por su ID
  async delete(id) {
    throw new Error("Method not implemented");
  }
}