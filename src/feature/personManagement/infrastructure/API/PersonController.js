// src/controllers/persona/PersonaController.js

export class PersonController {
  constructor(personaUseCases) {
    this.personaUseCases = personaUseCases;
    this.createPerson = this.createPerson.bind(this);
  }

  async createPerson(req, res) {
    try {
      const person = await this.personaUseCases.createPerson(req.body);
      res.status(201).json(person);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Obtener una persona por su ID
  async getPerson(req, res) {
    // Método aún no implementado
  }

  // Obtener todas las personas
  async getAllPersons(req, res) {
    // Método aún no implementado
  }

  // Actualizar una persona
  async updatePerson(req, res) {
    // Método aún no implementado
  }

  // Eliminar una persona
  async deletePerson(req, res) {
    // Método aún no implementado
  }
}