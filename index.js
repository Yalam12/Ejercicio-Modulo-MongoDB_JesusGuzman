import User from './models/user.js';
import UserDAO from './dataAccess/userDAO.js';

(async () => {
  const userdao = new UserDAO();
  await userdao.init();

  // Crear
  const ids = [];
  ids.push(await userdao.crear(new User('Martin1', 'martin1@gmail.com')));
  ids.push(await userdao.crear(new User('Martin2', 'martin2@gmail.com')));
  ids.push(await userdao.crear(new User('Martin3', 'martin3@gmail.com')));
  ids.push(await userdao.crear(new User('Martin4', 'martin4@gmail.com')));

  // Consultar todos
  const usuarios = await userdao.obtenerTodos();
  console.log('Usuarios:', usuarios);

  // Consultar por id
  const uno = await userdao.obtenerPorId(ids[0]);
  console.log('Uno:', uno);

  // Actualizar
  const actualizado = await userdao.actualizar(ids[1], { email: 'nuevo2@gmail.com' });
  console.log('Actualizado:', actualizado);

  // Borrar
  const eliminado = await userdao.eliminar(ids[2]);
  console.log('Eliminado:', eliminado);

  await userdao.cerrar();
})();
