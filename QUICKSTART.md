# ⚡ Inicio Rápido - Landing Page Generator

## 🚀 Empezar en 3 Pasos

### Paso 1: Configurar API Key

Crea un archivo \`.env\` en la raíz del proyecto:

\`\`\`bash
# Copiar el ejemplo
cp .env.example .env
\`\`\`

Edita \`.env\` y agrega tu API key de OpenAI:

\`\`\`env
OPENAI_API_KEY=sk-tu-api-key-aqui
PORT=3000
\`\`\`

**¿No tienes API key?** → [Obtener aquí](https://platform.openai.com/api-keys)

---

### Paso 2: Instalar Dependencias

\`\`\`bash
npm install
\`\`\`

---

### Paso 3: Ejecutar

\`\`\`bash
npm start
\`\`\`

**¡Listo!** Abre tu navegador en: **http://localhost:3000**

---

## 🐳 Inicio Rápido con Docker

### Opción 1: Docker Run

\`\`\`bash
# Construir
docker build -t landing-page-generator .

# Ejecutar
docker run -p 3000:3000 -e OPENAI_API_KEY=tu-api-key landing-page-generator
\`\`\`

### Opción 2: Docker Compose

\`\`\`bash
# Asegúrate de tener .env configurado
docker-compose up
\`\`\`

---

## ☁️ Desplegar en Render (5 minutos)

### 1. Subir a GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
\`\`\`

### 2. Crear Servicio en Render

1. Ve a [dashboard.render.com](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Conecta tu repositorio
4. Selecciona:
   - **Environment**: Docker
   - **Plan**: Free

### 3. Agregar Variable de Entorno

En **Environment**:
- Key: \`OPENAI_API_KEY\`
- Value: tu API key

### 4. Deploy

Click **"Create Web Service"** → ¡Listo!

---

## 📝 Uso Básico

### Desde la Interfaz Web

1. Abre http://localhost:3000
2. Ingresa un tema (ej: "Cafetería Artesanal")
3. Click en "Generar Landing Page"
4. Espera 10-30 segundos
5. ¡Descarga o copia tu landing page!

### Desde la API

\`\`\`bash
curl -X POST http://localhost:3000/api/generate-landing \
  -H "Content-Type: application/json" \
  -d '{"tema": "Gimnasio Fitness Premium"}'
\`\`\`

---

## 🎨 Ejemplos de Temas

Prueba con estos temas:

- ☕ Cafetería Artesanal
- 💪 Gimnasio Fitness Premium
- 🧘 App de Meditación y Mindfulness
- 📱 Agencia de Marketing Digital
- 🍕 Restaurante Italiano Gourmet
- 🏨 Hotel Boutique de Lujo
- 🎓 Plataforma de Cursos Online
- 🚗 Concesionario de Autos Eléctricos

---

## 🔧 Comandos Útiles

\`\`\`bash
# Desarrollo con auto-reload
npm run dev

# Producción
npm start

# Ver logs de Docker
docker logs <container-id>

# Detener Docker Compose
docker-compose down

# Reconstruir imagen
docker-compose up --build
\`\`\`

---

## 📚 Documentación Completa

- **README.md** - Documentación principal
- **DEPLOY.md** - Guía de despliegue detallada
- **API_EXAMPLES.md** - Ejemplos de uso de la API
- **ARCHITECTURE.md** - Arquitectura del sistema
- **PROJECT_SUMMARY.md** - Resumen del proyecto

---

## ❓ Problemas Comunes

### Error: "OPENAI_API_KEY no definida"

**Solución**: Verifica que tu archivo \`.env\` existe y tiene la API key correcta.

### Error: "insufficient_quota"

**Solución**: Agrega créditos a tu cuenta de OpenAI en [platform.openai.com/account/billing](https://platform.openai.com/account/billing)

### El servidor no inicia

**Solución**: 
1. Verifica que el puerto 3000 esté libre
2. Ejecuta \`npm install\` de nuevo
3. Revisa los logs para más detalles

### Docker build falla

**Solución**:
1. Verifica que Docker esté corriendo
2. Ejecuta \`docker system prune\` para limpiar
3. Intenta de nuevo

---

## 💡 Tips

- **Desarrollo**: Usa \`npm run dev\` para auto-reload
- **Costos**: GPT-3.5-turbo es más barato que GPT-4
- **Performance**: Considera cachear landing pages generadas
- **Seguridad**: Nunca compartas tu API key públicamente

---

## 🎯 Próximos Pasos

1. ✅ Prueba localmente
2. ✅ Genera algunas landing pages
3. ✅ Construye la imagen Docker
4. ✅ Despliega en Render
5. ✅ Comparte tu URL pública

---

## 📞 Ayuda

¿Necesitas ayuda? Revisa:

- [Documentación de OpenAI](https://platform.openai.com/docs)
- [Documentación de Render](https://render.com/docs)
- [Documentación de Docker](https://docs.docker.com)

---

**¡Disfruta creando landing pages con IA!** 🚀✨
