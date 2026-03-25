//importar la libreria Superfest, permite simular solicitudes de HTTP en ls pruebas.
const request = require('supertest');

//importat Express el framework para crear el servidor.
const express = require('express');

//crear aplicacion de express
const app = express();

//Middleware para que express pueda interpretar a JSON en el cuerpo de las solicitudes.
app.use(json());

//simulamos la base de datos en memoria.
let usuarios = [];

//-----------------ruta de registro------------------.
app.post('/registro', (req, res) => {
    //extrae usuarios y contraseña del cuerpo de la solicitud.
    const { usuario, contraseña } = req.body;

    // verifica si el usuario existe en base de datos.
    const existe = usuarios.find(u => u.usuario === usuario);

    // si existe, devuelve error 400 con mensaje
    if (existe) {
        return res.status(400).json({ mensaje: "El usuario ya existe" });
    }

    // si no existe agregalo al arreglo de usuarios.
    usuarios.push({ usuario, contraseña });

    //devuelve  respuesta 201 (creado)
    res.status(201).json({ mensaje: "Usaurio registrado exitosamente" });
});


//------------------- Ruta de Login-------------------.
app.post('/login', (req, res) => {
    //Extrae usuarios y contraseña del cuerpo de la solicitud
    const { usuario, contraseña } = req.body;

    // Busca usuario que concida con la contraseña
    const encontrado = usuarios.find(u => u.usuario === usuario && u.contraseña === contraseña);

    // si lo encunetra devuelve un mensaje de autenticacion exitosa.
    if (encontrado) {
        res.json({ mensaje: "Autenticacion satisfctoria" });
    } else {
        // si no lo encuentras develve un valor error 401.
        res.status(401).json({ mensaje: "Error en la autenticación" });
    }
});






