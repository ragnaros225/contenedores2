# 🚀 Landing Page Generator con IA

Servicio web que genera landing pages profesionales completas usando OpenAI GPT-4. Simplemente ingresa un tema y obtén HTML + CSS listo para usar.

![Node.js](https://img.shields.io/badge/Node.js-18-green)
![Express](https://img.shields.io/badge/Express-4.18-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-orange)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## ✨ Características

- 🤖 **IA Generativa**: Usa GPT-4 para crear landing pages únicas y profesionales
- 🎨 **Diseño Moderno**: Genera HTML con CSS integrado, responsive y atractivo
- 👀 **Vista Previa**: Visualiza el resultado antes de descargar
- 📥 **Descarga Directa**: Obtén el archivo HTML listo para usar
- 📋 **Copiar Código**: Copia el código al portapapeles con un clic
- 🐳 **Docker Ready**: Empaquetado y listo para desplegar
- ☁️ **Deploy en Render**: Configurado para despliegue gratuito

## 🛠️ Tecnologías

- **Backend**: Node.js + Express
- **IA**: OpenAI GPT-4 API
- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **Containerización**: Docker
- **Deploy**: Render (Free Tier)

## 📋 Requisitos Previos

- Node.js 18+ (para desarrollo local)
- Docker (para containerización)
- Cuenta de OpenAI con API Key ([obtener aquí](https://platform.openai.com/api-keys))
- Cuenta de Render (para despliegue)

## 🚀 Instalación y Uso Local

### 1. Clonar el repositorio

\`\`\`bash
git clone <tu-repositorio>
cd Contenedores2
\`\`\`

### 2. Instalar dependencias

\`\`\`bash
npm install
\`\`\`

### 3. Configurar variables de entorno

Crea un archivo \`.env\` basado en \`.env.example\`:

\`\`\`bash
cp .env.example .env
\`\`\`

Edita el archivo \`.env\` y agrega tu API key de OpenAI:

\`\`\`env
OPENAI_API_KEY=sk-tu-api-key-aqui
PORT=3000
\`\`\`

### 4. Ejecutar en modo desarrollo

\`\`\`bash
npm run dev
\`\`\`

La aplicación estará disponible en: **http://localhost:3000**

### 5. Ejecutar en modo producción

\`\`\`bash
npm start
\`\`\`

## 🐳 Docker

### Construir la imagen

\`\`\`bash
docker build -t landing-page-generator .
\`\`\`

### Ejecutar el contenedor

\`\`\`bash
docker run -p 3000:3000 -e OPENAI_API_KEY=tu-api-key landing-page-generator
\`\`\`

### Usando Docker Compose (opcional)

Crea un archivo \`docker-compose.yml\`:

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
    restart: unless-stopped
\`\`\`

Ejecutar:

\`\`\`bash
docker-compose up -d
\`\`\`

## ☁️ Despliegue en Render

### Opción 1: Desde el Dashboard de Render

1. Ve a [Render Dashboard](https://dashboard.render.com/)
2. Click en "New +" → "Web Service"
3. Conecta tu repositorio de GitHub
4. Configura:
   - **Name**: landing-page-generator
   - **Environment**: Docker
   - **Plan**: Free
5. Agrega la variable de entorno:
   - Key: \`OPENAI_API_KEY\`
   - Value: tu API key de OpenAI
6. Click en "Create Web Service"

### Opción 2: Usando render.yaml (Blueprint)

El archivo \`render.yaml\` ya está configurado. Solo necesitas:

1. Hacer push de tu código a GitHub
2. En Render, selecciona "New Blueprint Instance"
3. Conecta tu repositorio
4. Agrega tu \`OPENAI_API_KEY\` cuando se solicite

### Configuración de Variables de Entorno en Render

En el dashboard de Render, ve a tu servicio → Environment y agrega:

\`\`\`
OPENAI_API_KEY=sk-tu-api-key-aqui
\`\`\`

## 📡 API Endpoints

### POST /api/generate-landing

Genera una landing page basada en un tema.

**Request Body:**
\`\`\`json
{
  "tema": "Cafetería Artesanal"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "tema": "Cafetería Artesanal",
  "html": "<!DOCTYPE html>...",
  "tokens_used": 2847
}
\`\`\`

### GET /health

Health check endpoint para monitoreo.

**Response:**
\`\`\`json
{
  "status": "ok",
  "service": "Landing Page Generator",
  "timestamp": "2025-12-02T04:27:20.000Z"
}
\`\`\`

## 💡 Ejemplos de Uso

### Desde la Interfaz Web

1. Abre la aplicación en tu navegador
2. Ingresa un tema (ej: "Cafetería Artesanal")
3. Click en "Generar Landing Page"
4. Espera 10-30 segundos
5. Visualiza, descarga o copia el código generado

### Desde la API (curl)

\`\`\`bash
curl -X POST http://localhost:3000/api/generate-landing \\
  -H "Content-Type: application/json" \\
  -d '{"tema": "Gimnasio Fitness Premium"}'
\`\`\`

### Desde JavaScript

\`\`\`javascript
const response = await fetch('http://localhost:3000/api/generate-landing', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ tema: 'App de Meditación' })
});

const data = await response.json();
console.log(data.html);
\`\`\`

## 🎨 Temas Sugeridos

- ☕ Cafetería Artesanal
- 💪 Gimnasio Fitness Premium
- 🧘 App de Meditación y Mindfulness
- 📱 Agencia de Marketing Digital
- 🍕 Restaurante Italiano
- 🏨 Hotel Boutique
- 🎓 Plataforma de Cursos Online
- 🚗 Concesionario de Autos
- 💼 Consultoría Empresarial
- 🎮 Estudio de Videojuegos

## 🔧 Estructura del Proyecto

\`\`\`
Contenedores2/
├── public/              # Frontend estático
│   ├── index.html      # Interfaz principal
│   ├── styles.css      # Estilos CSS
│   └── app.js          # Lógica del cliente
├── server.js           # Servidor Express
├── package.json        # Dependencias
├── Dockerfile          # Configuración Docker
├── .dockerignore       # Archivos ignorados por Docker
├── render.yaml         # Configuración de Render
├── .env.example        # Ejemplo de variables de entorno
└── README.md           # Este archivo
\`\`\`

## ⚙️ Configuración Avanzada

### Cambiar el modelo de OpenAI

En \`server.js\`, línea ~35:

\`\`\`javascript
model: "gpt-4"  // Cambiar a "gpt-3.5-turbo" para menor costo
\`\`\`

### Ajustar tokens máximos

En \`server.js\`, línea ~60:

\`\`\`javascript
max_tokens: 4000  // Aumentar para landing pages más largas
\`\`\`

### Modificar el prompt

Edita el contenido del mensaje del sistema en \`server.js\` para cambiar el estilo de las landing pages generadas.

## 🐛 Troubleshooting

### Error: "insufficient_quota"

- **Causa**: No tienes créditos en tu cuenta de OpenAI
- **Solución**: Agrega créditos en [OpenAI Billing](https://platform.openai.com/account/billing)

### Error: "OPENAI_API_KEY no definida"

- **Causa**: La variable de entorno no está configurada
- **Solución**: Verifica tu archivo \`.env\` o las variables de entorno en Render

### El contenedor no inicia en Render

- **Causa**: Puerto incorrecto o variable de entorno faltante
- **Solución**: Render asigna el puerto automáticamente vía \`process.env.PORT\`

### Tiempo de espera muy largo

- **Causa**: GPT-4 puede tardar 20-40 segundos en generar
- **Solución**: Considera usar \`gpt-3.5-turbo\` para respuestas más rápidas

## 📊 Costos Estimados

### OpenAI API

- **GPT-4**: ~$0.03 - $0.12 por landing page (dependiendo de la complejidad)
- **GPT-3.5-turbo**: ~$0.002 - $0.008 por landing page

### Render (Free Tier)

- ✅ **Gratis**: 750 horas/mes
- ⚠️ El servicio se suspende después de 15 minutos de inactividad
- 🔄 Se reactiva automáticamente al recibir una petición (tarda ~30 segundos)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature\`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo \`LICENSE\` para más detalles.

## 👨‍💻 Autor

Desarrollado con ❤️ usando OpenAI GPT-4

## 🔗 Links Útiles

- [Documentación de OpenAI](https://platform.openai.com/docs)
- [Documentación de Render](https://render.com/docs)
- [Express.js](https://expressjs.com/)
- [Docker](https://docs.docker.com/)

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub
