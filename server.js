const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('¡Hola Mundo!');
});

// Endpoint adicional de ejemplo
app.get('/saludo', (req, res) => {
  res.send('¡Bienvenido a mi primer servidor Express!');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});