const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoint de health check para Render
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Landing Page Showcase',
    timestamp: new Date().toISOString()
  });
});

// Endpoint raíz
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📝 Interfaz web: http://localhost:${PORT}`);
  console.log(`✨ Mostrando landing pages hermosas`);
});
