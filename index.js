const express = requirecltar('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Ruta de registro
app.post('/registro', (_req, res) => {
    res.status(201).json({ mensaje: "Usuario registrado satisfactoriamente" });
});

// Ruta login
app.post('/login', (req, res) => {
    const { usuario, contraseña } = req.body;
    if (usuario === "ye" && contraseña === "1234") {
        res.json({ mensaje: "Autenticación satisfactoria" });
    } else {
        res.status(401).json({ mensaje: "Error en la autenticación" });
    }
});

//Ruta raíz opcional
app.get('/', (_req, res) => {
    res.send('Bienvenidos al servicio de autenticación');
});

//Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
