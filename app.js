const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Bienvenido al Sistema de Gestión Académica');
});

app.get('/aprendices', (req, res) => {
    res.send('Gestión de aprendices: módulo para administrar el registro, actualización y seguimiento de los aprendices del centro.');
});

app.get('/programas', (req, res) => {
    res.send('Gestión de programas de formación: módulo para administrar los programas académicos, fichas y planes de estudio.');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
