import pkg from "pg";
const { Pool } = pkg;

export class Bd {
  constructor({ host, port, user, password, database }) {
    this.config = {
      host,
      port,
      user,
      password,
      database,
    };

    this.pool = null;
  }

  async connect() {
    if (this.pool) {
      console.log("La conexión ya está inicializada");
      return this.pool;
    }

    this.pool = new Pool(this.config);

    try {
      // Probar conexión
      const client = await this.pool.connect();
      client.release();

      console.log("✅ Conectado a PostgreSQL");
      return this.pool;
    } catch (error) {
      console.error("❌ Error al conectar a la BD:", error);
      this.pool = null;
      throw error;
    }
  }

  async disconnect() {
    if (!this.pool) {
      console.log("No hay conexión activa");
      return;
    }

    try {
      await this.pool.end();
      this.pool = null;
      console.log("🔌 Conexión cerrada");
    } catch (error) {
      console.error("❌ Error al cerrar la conexión:", error);
      throw error;
    }
  }

  getPool() {
    if (!this.pool) {
      throw new Error("La conexión no ha sido inicializada");
    }
    return this.pool;
  }

  async initialize() {
    const pool = this.getPool();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS persona (
        id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        first_name VARCHAR(100) NOT NULL,
        last_name  VARCHAR(100) NOT NULL,
        email      VARCHAR(255) NOT NULL UNIQUE,
        birth_date DATE NOT NULL
      );
    `);
    console.log("✅ Tabla 'persona' verificada/creada");
  }
}