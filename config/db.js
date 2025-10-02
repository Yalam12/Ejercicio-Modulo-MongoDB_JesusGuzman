import { MongoClient } from 'mongodb';
import 'dotenv/config';

export default class Database {
  constructor() {
    this.uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017';
    this.dbName = process.env.MONGODB_DB ?? 'dbUsers';
    this.client = new MongoClient(this.uri, { ignoreUndefined: true });
    this.db = null;
  }

  async conectar() {
    try {
      if (!this.client.topology?.isConnected()) {
        await this.client.connect();
      }
      this.db = this.client.db(this.dbName);
      console.log('Conexion a MongoDB establecida');
    } catch (err) {
      console.error('Error conectando a MongoDB:', err.message);
      throw err;
    }
  }

  async desconectar() {
    try {
      await this.client.close();
      console.log('Desconexion exitosa');
    } catch (err) {
      console.error('Error al cerrar la conexion:', err.message);
      throw err;
    }
  }

  obtenerColeccion(nombre) {
    if (!this.db) throw new Error('Base de datos no inicializada. Llama a conectar() primero.');
    return this.db.collection(nombre);
  }
}
