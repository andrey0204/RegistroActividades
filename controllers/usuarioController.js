const connection = require('../db/connection');

const insertarUsuario = (usuario, callback) => {
  const sql = 'INSERT INTO Usuario (nombre, correo, contraseña, rol) VALUES (?, ?, ?, ?)';
  connection.query(sql, [usuario.nombre, usuario.correo, usuario.contraseña, usuario.rol], callback);
};

const obtenerUsuarios = (callback) => {
  connection.query('SELECT * FROM Usuario', callback);
};

const actualizarUsuario = (id, usuario, callback) => {
  const sql = 'UPDATE Usuario SET nombre = ?, correo = ?, contraseña = ?, rol = ? WHERE idUsuario = ?';
  connection.query(sql, [usuario.nombre, usuario.correo, usuario.contraseña, usuario.rol, id], callback);
};

const eliminarUsuario = (id, callback) => {
  connection.query('DELETE FROM Usuario WHERE idUsuario = ?', [id], callback);
};

module.exports = {
  insertarUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
};
