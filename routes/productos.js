const express = require('express');
const router = express.Router();

// --- BASE DE DATOS FICTICIA (Manejo de datos profesional) ---
const db = {
  clientes: [
    { id: 1, nombre: 'Juan Pérez', email: 'juan@example.com', status: 'Activo' },
    { id: 2, nombre: 'Ana García', email: 'ana@example.com', status: 'Pendiente' },
    { id: 3, nombre: 'Carlos Ruiz', email: 'carlos@example.com', status: 'Inactivo' }
  ],
  productos: [
    { id: 101, nombre: 'Laptop Pro', precio: 1200, stock: 5 },
    { id: 102, nombre: 'Monitor 4K', precio: 450, stock: 12 },
    { id: 103, nombre: 'Teclado Mecánico', precio: 80, stock: 0 }
  ]
};

// --- HELPER PARA EL DISEÑO (Layout) ---
// Esto evita repetir el HTML de cabecera y pie de página en cada ruta.
const layout = (title, content) => `
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Panel de Control</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
      :root { --primary-color: #2c3e50; }
      body { background-color: #f8f9fa; }
      .navbar { background-color: var(--primary-color); }
      .card { border: none; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
      .badge-stock { font-size: 0.85rem; }
    </style>
  </head>
  <body>
    <nav class="navbar navbar-expand-lg navbar-dark mb-4">
      <div class="container">
        <a class="navbar-brand" href="/">🚀 AdminPanel</a>
        <div class="navbar-nav">
          <a class="nav-link" href="/clientes">Clientes</a>
          <a class="nav-link" href="/productos">Productos</a>
        </div>
      </div>
    </nav>
    <div class="container">${content}</div>
  </body>
  </html>
`;

// --- RUTAS ---

// 1. Dashboard Principal
router.get('/', (req, res) => {
  const html = `
    <div class="row text-center">
      <div class="col-md-6">
        <div class="card p-4">
          <h3>👥 ${db.clientes.length} Clientes</h3>
          <a href="/clientes" class="btn btn-outline-primary mt-2">Gestionar</a>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card p-4">
          <h3>📦 ${db.productos.length} Productos</h3>
          <a href="/productos" class="btn btn-outline-primary mt-2">Ver Inventario</a>
        </div>
      </div>
    </div>
  `;
  res.send(layout('Dashboard', html));
});

// 2. Sección de Clientes
router.get('/clientes', (req, res) => {
  const rows = db.clientes.map(c => `
    <tr>
      <td>${c.id}</td>
      <td><strong>${c.nombre}</strong><br><small class="text-muted">${c.email}</small></td>
      <td><span class="badge ${c.status === 'Activo' ? 'bg-success' : 'bg-secondary'}">${c.status}</span></td>
    </tr>
  `).join('');

  const html = `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Gestión de Clientes</h2>
      <button class="btn btn-primary btn-sm">+ Nuevo Cliente</button>
    </div>
    <div class="table-responsive card">
      <table class="table table-hover mb-0">
        <thead class="table-light">
          <tr><th>ID</th><th>Nombre</th><th>Estado</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  res.send(layout('Clientes', html));
});

// 3. Sección de Productos
router.get('/productos', (req, res) => {
  const rows = db.productos.map(p => `
    <tr>
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td><strong>$${p.precio}</strong></td>
      <td>
        <span class="badge ${p.stock > 0 ? 'bg-info text-dark' : 'bg-danger'}">
          ${p.stock > 0 ? `${p.stock} unidades` : 'Sin Stock'}
        </span>
      </td>
    </tr>
  `).join('');

  const html = `
    <h2 class="mb-3">Inventario de Productos</h2>
    <div class="table-responsive card">
      <table class="table table-hover mb-0">
        <thead class="table-light">
          <tr><th>SKU</th><th>Producto</th><th>Precio</th><th>Stock</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  res.send(layout('Productos', html));
});

module.exports = router;