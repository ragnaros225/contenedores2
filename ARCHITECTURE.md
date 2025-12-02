# 🏗️ Arquitectura del Sistema

## Diagrama de Flujo

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                         👤 USUARIO                          │
│                    (Navegador Web)                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP Request
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    🎨 FRONTEND LAYER                        │
│  ┌──────────────┬──────────────┬──────────────┐            │
│  │  index.html  │  styles.css  │    app.js    │            │
│  └──────────────┴──────────────┴──────────────┘            │
│         Interfaz moderna con gradientes                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ POST /api/generate-landing
                         │ { "tema": "Cafetería Artesanal" }
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   🚀 BACKEND API (Express)                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │  server.js                                         │    │
│  │  • Validación de inputs                           │    │
│  │  • Manejo de errores                              │    │
│  │  • CORS habilitado                                │    │
│  └────────────────────────────────────────────────────┘    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ API Call
                         │ openai.chat.completions.create()
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    🤖 OPENAI GPT-4 API                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │  • Recibe el tema                                  │    │
│  │  • Genera HTML completo con CSS                   │    │
│  │  • Retorna código listo para usar                 │    │
│  └────────────────────────────────────────────────────┘    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTML Response
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    📦 RESPUESTA AL CLIENTE                  │
│  {                                                          │
│    "success": true,                                         │
│    "tema": "Cafetería Artesanal",                          │
│    "html": "<!DOCTYPE html>...",                           │
│    "tokens_used": 2847                                     │
│  }                                                          │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## Containerización con Docker

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    🐳 DOCKER CONTAINER                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Node.js 18 Alpine (Base Image)                   │    │
│  │  ├── /app                                          │    │
│  │  │   ├── server.js                                │    │
│  │  │   ├── package.json                             │    │
│  │  │   ├── node_modules/                            │    │
│  │  │   └── public/                                  │    │
│  │  │       ├── index.html                           │    │
│  │  │       ├── styles.css                           │    │
│  │  │       └── app.js                               │    │
│  │  │                                                 │    │
│  │  └── Expone Puerto 3000                           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                             │
│  Variables de Entorno:                                     │
│  • OPENAI_API_KEY                                          │
│  • PORT                                                    │
│  • NODE_ENV                                                │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## Despliegue en Render

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    ☁️ RENDER PLATFORM                       │
│                                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │  1. GitHub Repository                              │    │
│  │     └── Push automático detectado                 │    │
│  └────────────────────────────────────────────────────┘    │
│                         │                                   │
│                         ▼                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │  2. Build Process                                  │    │
│  │     • Clona repositorio                            │    │
│  │     • Lee Dockerfile                               │    │
│  │     • Construye imagen                             │    │
│  │     • Ejecuta contenedor                           │    │
│  └────────────────────────────────────────────────────┘    │
│                         │                                   │
│                         ▼                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │  3. Deployment                                     │    │
│  │     • Asigna URL pública                           │    │
│  │     • Configura HTTPS automático                   │    │
│  │     • Health checks (/health)                      │    │
│  │     • Auto-restart en fallos                       │    │
│  └────────────────────────────────────────────────────┘    │
│                         │                                   │
│                         ▼                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │  4. Servicio Live                                  │    │
│  │     🌐 https://landing-page-generator.onrender.com │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## Flujo de Datos Completo

\`\`\`
Usuario ingresa tema
       │
       ▼
Frontend valida input
       │
       ▼
POST /api/generate-landing
       │
       ▼
Backend recibe request
       │
       ├── Valida tema existe
       │
       ├── Prepara prompt para GPT-4
       │
       ▼
Llama a OpenAI API
       │
       ├── Envía tema + instrucciones
       │
       ├── GPT-4 genera HTML + CSS
       │
       ▼
Recibe respuesta de OpenAI
       │
       ├── Extrae HTML generado
       │
       ├── Cuenta tokens usados
       │
       ▼
Retorna JSON al frontend
       │
       ▼
Frontend procesa respuesta
       │
       ├── Muestra código en editor
       │
       ├── Habilita vista previa
       │
       ├── Permite descarga
       │
       └── Permite copiar
\`\`\`

---

## Componentes del Sistema

### 1. Frontend (Cliente)
- **Tecnología**: HTML5, CSS3, JavaScript Vanilla
- **Responsabilidades**:
  - Capturar input del usuario
  - Mostrar estados de carga
  - Renderizar resultados
  - Manejar vista previa
  - Descargar archivos

### 2. Backend (Servidor)
- **Tecnología**: Node.js + Express
- **Responsabilidades**:
  - Servir archivos estáticos
  - Validar requests
  - Comunicarse con OpenAI
  - Manejar errores
  - Health checks

### 3. IA (OpenAI)
- **Modelo**: GPT-4
- **Responsabilidades**:
  - Generar HTML semántico
  - Crear CSS moderno
  - Diseñar layout responsive
  - Incluir contenido relevante

### 4. Infraestructura
- **Docker**: Containerización
- **Render**: Hosting y deployment
- **GitHub**: Control de versiones

---

## Endpoints de la API

### POST /api/generate-landing
**Descripción**: Genera una landing page basada en un tema

**Request**:
\`\`\`json
{
  "tema": "Cafetería Artesanal"
}
\`\`\`

**Response (200 OK)**:
\`\`\`json
{
  "success": true,
  "tema": "Cafetería Artesanal",
  "html": "<!DOCTYPE html>...",
  "tokens_used": 2847
}
\`\`\`

**Errores**:
- 400: Tema faltante
- 402: Cuota de OpenAI excedida
- 500: Error del servidor

### GET /health
**Descripción**: Health check para monitoreo

**Response (200 OK)**:
\`\`\`json
{
  "status": "ok",
  "service": "Landing Page Generator",
  "timestamp": "2025-12-02T04:27:20.000Z"
}
\`\`\`

### GET /
**Descripción**: Sirve la interfaz web principal

**Response**: HTML de la aplicación

---

## Variables de Entorno

| Variable | Descripción | Requerida | Default |
|----------|-------------|-----------|---------|
| \`OPENAI_API_KEY\` | API key de OpenAI | ✅ Sí | - |
| \`PORT\` | Puerto del servidor | ❌ No | 3000 |
| \`NODE_ENV\` | Entorno de ejecución | ❌ No | development |

---

## Seguridad

### Implementado
- ✅ Variables de entorno para secrets
- ✅ CORS configurado
- ✅ Validación de inputs
- ✅ Manejo de errores
- ✅ HTTPS en producción

### Recomendaciones Adicionales
- 🔒 Implementar rate limiting
- 🔒 Agregar autenticación
- 🔒 Logs de auditoría
- 🔒 Monitoreo de costos
- 🔒 Backup de datos

---

## Escalabilidad

### Actual (Free Tier)
- 1 instancia
- 512 MB RAM
- Suspensión después de 15 min inactividad

### Escalado Futuro
- Múltiples instancias
- Load balancer
- Cache de respuestas
- Queue para requests
- Base de datos para historial

---

## Monitoreo

### Métricas Clave
- Requests por minuto
- Tiempo de respuesta
- Tokens consumidos
- Tasa de errores
- Uptime

### Herramientas
- Render Dashboard (incluido)
- OpenAI Usage Dashboard
- Custom logging
- Error tracking (opcional: Sentry)

---

## Costos Operacionales

### Infraestructura
- **Render Free**: $0/mes
- **Render Starter**: $7/mes (sin suspensión)

### API
- **OpenAI GPT-4**: $0.03/1K input tokens, $0.06/1K output tokens
- **Estimado por landing page**: $0.03 - $0.12

### Total Mensual (100 landing pages)
- Render Free + GPT-4: $3 - $12/mes
- Render Starter + GPT-4: $10 - $19/mes

---

## 🎯 Optimizaciones Posibles

1. **Cache**: Guardar landing pages generadas
2. **Streaming**: Mostrar HTML mientras se genera
3. **Templates**: Usar plantillas base + personalización
4. **Batch Processing**: Generar múltiples a la vez
5. **CDN**: Servir assets estáticos más rápido
