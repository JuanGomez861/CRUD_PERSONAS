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
    const { firstName, lastName, email, birthDate } = data;

    if (!firstName || !lastName || !email || !birthDate) {
      throw new Error("Todos los campos son obligatorios");
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      throw new Error("El email no tiene un formato válido");
    }

    const birth = new Date(birthDate);
    if (isNaN(birth.getTime())) {
      throw new Error("La fecha de nacimiento no es válida");
    }

    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    const hasHadBirthdayThisYear =
      today.getMonth() > birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());

    if (age - (hasHadBirthdayThisYear ? 0 : 1) < 18) {
      throw new Error("La persona debe ser mayor de 18 años");
    }

    const person = new Person({ firstName, lastName, email, birthDate: birth });
    return await this.personRepo.create(person);
  }

  async getPerson(id) {
    if (!id) throw new Error("El id es obligatorio");

    const person = await this.personRepo.findById(id);
    if (!person) throw new Error("Persona no encontrada");

    return person;
  }

  async getAllPersons() {
    return await this.personRepo.findAll();
  }

  async updatePerson(id, data) {
    const person = new Person(data);
    return await this.personRepo.update(id, person);
  }

  async deletePerson(id) {
    return await this.personRepo.delete(id);
  }
}