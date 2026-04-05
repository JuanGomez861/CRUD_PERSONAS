// src/usecases/persona/PersonaUseCases.js

import { IPersonRepository } from "../domain/IPersonRepository.js";
import { Person } from "../domain/person.js";

export class PersonUseCases {
  constructor(personRepo) {
    if (!(personRepo instanceof IPersonRepository)) {
      throw new Error("Invalid repository");
    }
    this.personRepo = personRepo;
  }

  async createPerson(data) {
    const person = new Person(data);
    return await this.personRepo.create(person);
  }

  async getPerson(id) {
    return await this.personRepo.findById(id);
  }

  async updatePerson(id, data) {
    const person = new Person(data);
    return await this.personRepo.update(id, person);
  }

  async deletePerson(id) {
    return await this.personRepo.delete(id);
  }
}