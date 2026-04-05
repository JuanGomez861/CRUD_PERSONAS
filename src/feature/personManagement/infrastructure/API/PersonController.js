// src/controllers/persona/PersonaController.js

export class PersonController {
  constructor(personaUseCases) {
    this.personaUseCases = personaUseCases;
    this.createPerson = this.createPerson.bind(this);
    this.getPerson    = this.getPerson.bind(this);
    this.getAllPersons = this.getAllPersons.bind(this);
  }

  async createPerson(req, res) {
    try {
      const person = await this.personaUseCases.createPerson(req.body);
      res.status(201).json(person);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getPerson(req, res) {
    try {
      const person = await this.personaUseCases.getPerson(req.params.id);
      res.json(person);
    } catch (error) {
      const status = error.message === "Persona no encontrada" ? 404 : 400;
      res.status(status).json({ message: error.message });
    }
  }

  async getAllPersons(req, res) {
    try {
      const persons = await this.personaUseCases.getAllPersons();
      res.json(persons);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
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