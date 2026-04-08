const express = require('express');
const app = express();

// Importar rutas
const clientesRoutes = require('./routes/clientes');
const productosRoutes = require('./routes/productos');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Usar rutas
app.use('/clientes', clientesRoutes);
app.use('/productos', productosRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// Servidor
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});

