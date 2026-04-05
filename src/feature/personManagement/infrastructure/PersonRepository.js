// src/infrastructure/persona/PersonaRepositoryPG.js

import { IPersonRepository } from "../domain/IPersonRepository.js";

export class PersonRepositoryPG extends IPersonRepository {
  constructor(db) {
    super();
    this.db = db; // Instancia Bd — el pool se obtiene después de conectar
  }

  // Crea una persona en la base de datos
  async create(person) {
    const pool = this.db.getPool();
    const { firstName, lastName, email, birthDate } = person;
    const result = await pool.query(
      `INSERT INTO persona (first_name, last_name, email, birth_date)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [firstName, lastName, email, birthDate]
    );
    return result.rows[0];
  }

  // Encuentra una persona por su ID
  async findById(id) {
    const pool = this.db.getPool();
    const result = await pool.query(
      `SELECT * FROM persona WHERE id = $1`,
      [id]
    );
    return result.rows[0] ?? null;
  }

  // Obtiene todas las personas
  async findAll() {
    const pool = this.db.getPool();
    const result = await pool.query(`SELECT * FROM persona`);
    return result.rows;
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