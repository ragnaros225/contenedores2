# Ejemplos de Uso de la API

## Usando curl

### Generar Landing Page

\`\`\`bash
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{
    "tema": "Cafetería Artesanal"
  }'
\`\`\`

### Health Check

\`\`\`bash
curl http://localhost:3000/health
\`\`\`

## Usando JavaScript (Fetch API)

\`\`\`javascript
// Generar landing page
async function generateLandingPage(tema) {
  try {
    const response = await fetch('http://localhost:3000/api/generate-landing', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tema })
    });

    const data = await response.json();
    
    if (data.success) {
      console.log('HTML generado:', data.html);
      console.log('Tokens usados:', data.tokens_used);
      
      // Guardar en archivo
      const blob = new Blob([data.html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'landing-page.html';
      a.click();
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Usar
generateLandingPage('Gimnasio Fitness Premium');
\`\`\`

## Usando Python (requests)

\`\`\`python
import requests
import json

def generate_landing_page(tema):
    url = 'http://localhost:3000/api/generate-landing'
    headers = {'Content-Type': 'application/json'}
    data = {'tema': tema}
    
    response = requests.post(url, headers=headers, json=data)
    
    if response.status_code == 200:
        result = response.json()
        
        # Guardar HTML en archivo
        filename = tema.lower().replace(' ', '-') + '.html'
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(result['html'])
        
        print(f'Landing page generada: {filename}')
        print(f'Tokens usados: {result["tokens_used"]}')
    else:
        print(f'Error: {response.json()["error"]}')

# Usar
generate_landing_page('App de Meditación y Mindfulness')
\`\`\`

## Usando Node.js (axios)

\`\`\`javascript
const axios = require('axios');
const fs = require('fs');

async function generateLandingPage(tema) {
  try {
    const response = await axios.post('http://localhost:3000/api/generate-landing', {
      tema: tema
    });

    const { html, tokens_used } = response.data;
    
    // Guardar en archivo
    const filename = tema.toLowerCase().replace(/\s+/g, '-') + '.html';
    fs.writeFileSync(filename, html, 'utf-8');
    
    console.log(`✅ Landing page generada: ${filename}`);
    console.log(`📊 Tokens usados: ${tokens_used}`);
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data?.error || error.message);
  }
}

// Usar
generateLandingPage('Agencia de Marketing Digital');
\`\`\`

## Usando PowerShell

\`\`\`powershell
# Generar landing page
$body = @{
    tema = "Restaurante Italiano"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-landing" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body

# Guardar HTML
$response.html | Out-File -FilePath "landing-page.html" -Encoding UTF8

Write-Host "✅ Landing page generada"
Write-Host "📊 Tokens usados: $($response.tokens_used)"
\`\`\`

## Respuestas de la API

### Éxito (200 OK)

\`\`\`json
{
  "success": true,
  "tema": "Cafetería Artesanal",
  "html": "<!DOCTYPE html>\n<html lang=\"es\">...",
  "tokens_used": 2847
}
\`\`\`

### Error - Tema faltante (400 Bad Request)

\`\`\`json
{
  "error": "El campo \"tema\" es requerido"
}
\`\`\`

### Error - Cuota excedida (402 Payment Required)

\`\`\`json
{
  "error": "Cuota de API de OpenAI excedida. Por favor, verifica tu cuenta."
}
\`\`\`

### Error - Error del servidor (500 Internal Server Error)

\`\`\`json
{
  "error": "Error al generar la landing page",
  "details": "Mensaje de error específico"
}
\`\`\`

## Ejemplos de Temas

\`\`\`bash
# Negocios
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "Consultoría Empresarial"}'

# Salud y Bienestar
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "Clínica Dental Moderna"}'

# Tecnología
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "SaaS de Gestión de Proyectos"}'

# Educación
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "Academia de Idiomas Online"}'

# E-commerce
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "Tienda de Ropa Sostenible"}'
\`\`\`

## Integración con Webhooks

\`\`\`javascript
// Ejemplo: Generar landing page cuando se crea un nuevo cliente
app.post('/webhook/new-customer', async (req, res) => {
  const { customerName, businessType } = req.body;
  
  // Generar landing page automáticamente
  const landingResponse = await fetch('http://localhost:3000/api/generate-landing', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tema: businessType })
  });
  
  const { html } = await landingResponse.json();
  
  // Enviar por email, guardar en DB, etc.
  await sendEmailWithAttachment(customerName, html);
  
  res.json({ success: true });
});
\`\`\`

## Rate Limiting

Para evitar costos excesivos de OpenAI, considera implementar rate limiting:

\`\`\`javascript
// Ejemplo usando express-rate-limit
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // máximo 10 requests por ventana
  message: 'Demasiadas solicitudes, intenta de nuevo más tarde'
});

app.use('/api/generate-landing', limiter);
\`\`\`
