const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const controller = require('../controllers/usuarioController');

router.post('/usuarios', (req, res) => {
  const { nombre, correo, contraseña, rol } = req.body;
  const nuevoUsuario = new Usuario(nombre, correo, contraseña, rol);
  controller.insertarUsuario(nuevoUsuario, (err) => {
    if (err) return res.status(500).send('Error al insertar usuario');
    res.send('Usuario insertado correctamente');
  });
});

router.get('/usuarios', (req, res) => {
  controller.obtenerUsuarios((err, results) => {
    if (err) return res.status(500).send('Error al obtener usuarios');
    res.json(results);
  });
});

router.put('/usuarios/:id', (req, res) => {
  const id = req.params.id;
  const { nombre, correo, contraseña, rol } = req.body;
  const usuarioActualizado = new Usuario(nombre, correo, contraseña, rol);
  controller.actualizarUsuario(id, usuarioActualizado, (err) => {
    if (err) return res.status(500).send('Error al actualizar usuario');
    res.send('Usuario actualizado correctamente');
  });
});

router.delete('/usuarios/:id', (req, res) => {
  const id = req.params.id;
  controller.eliminarUsuario(id, (err) => {
    if (err) return res.status(500).send('Error al eliminar usuario');
    res.send('Usuario eliminado correctamente');
  });
});

module.exports = router;
