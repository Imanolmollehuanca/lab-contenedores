const express = require('express');
const router = express.Router();

// Simulamos una base de datos de clientes
const customers = [
  { id: 1, name: 'Imanol Molllehuanca', status: 'Activo' },
  { id: 2, name: 'Ana García', status: 'Pendiente' },
  { id: 3, name: 'Carlos Ruiz', status: 'Inactivo' }
];

router.get('/', (req, res) => {
  // Generamos el HTML con un diseño moderno (CSS embebido para el ejemplo)
  const rows = customers.map(c => `
    <tr>
      <td>${c.id}</td>
      <td><strong>${c.name}</strong></td>
      <td><span class="badge ${c.status.toLowerCase()}">${c.status}</span></td>
    </tr>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Panel de Clientes</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/water.css@2/out/water.css">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .badge { padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; }
        .activo { background: #d4edda; color: #155724; }
        .pendiente { background: #fff3cd; color: #856404; }
        .inactivo { background: #f8d7da; color: #721c24; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      </style>
    </head>
    <body>
      <header>
        <h1>👥 Gestión de Clientes</h1>
        <p>Visualización en tiempo real de la base de datos.</p>
      </header>
      <main>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre del Cliente</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </main>
    </body>
    </html>
  `);
});

module.exports = router;