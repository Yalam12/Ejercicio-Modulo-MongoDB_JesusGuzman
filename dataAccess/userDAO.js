import { ObjectId } from 'mongodb';
import Database from '../config/db.js';

export default class UserDAO {
  constructor() {
    this.db = new Database();
    this.collection = null;
  }

  async init() {
    await this.db.conectar();
    this.collection = this.db.obtenerColeccion('users');
  }

  //  Crear
  async crear(usuario) {
    const { username, email } = usuario;
    if (!username || !email) throw new Error('username y email son requeridos');
    const res = await this.collection.insertOne({ username, email, createdAt: new Date() });
    return res.insertedId;
  }

  // Obtener todos
  async obtenerTodos() {
    return await this.collection.find({}).sort({ createdAt: -1 }).toArray();
  }

  //  Obtener por id
  async obtenerPorId(id) {
    const _id = new ObjectId(String(id));
    return await this.collection.findOne({ _id });
  }

  //  Actualizar 
  async actualizar(id, nuevoUsuario) {
    const _id = new ObjectId(String(id));
    const { matchedCount, modifiedCount } = await this.collection.updateOne(
      { _id },
      { $set: { ...nuevoUsuario, updatedAt: new Date() } }
    );
    if (!matchedCount) throw new Error('Usuario no encontrado');
    return modifiedCount > 0;
  }

  //  Eliminar
  async eliminar(id) {
    const _id = new ObjectId(String(id));
    const res = await this.collection.deleteOne({ _id });
    return res.deletedCount > 0;
  }

  async cerrar() {
    await this.db.desconectar();
  }
}
