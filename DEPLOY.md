# 🚀 Guía Rápida de Despliegue en Render

## Pasos para Desplegar

### 1. Preparar el Repositorio

Primero, inicializa Git y sube tu código a GitHub:

\`\`\`bash
# Inicializar repositorio Git
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit: Landing Page Generator"

# Crear repositorio en GitHub y conectarlo
git remote add origin https://github.com/tu-usuario/landing-page-generator.git
git branch -M main
git push -u origin main
\`\`\`

### 2. Crear Servicio en Render

1. Ve a [https://dashboard.render.com/](https://dashboard.render.com/)
2. Haz clic en **"New +"** → **"Web Service"**
3. Conecta tu repositorio de GitHub
4. Selecciona el repositorio que acabas de crear

### 3. Configurar el Servicio

En la página de configuración:

- **Name**: \`landing-page-generator\` (o el nombre que prefieras)
- **Environment**: **Docker**
- **Region**: Selecciona la más cercana a ti
- **Branch**: \`main\`
- **Plan**: **Free**

### 4. Variables de Entorno

En la sección **Environment Variables**, agrega:

| Key | Value |
|-----|-------|
| \`OPENAI_API_KEY\` | Tu API key de OpenAI (ej: \`sk-...\`) |

**⚠️ IMPORTANTE**: Obtén tu API key en [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 5. Desplegar

1. Haz clic en **"Create Web Service"**
2. Render comenzará a:
   - Clonar tu repositorio
   - Construir la imagen Docker
   - Desplegar el contenedor
3. Espera 2-5 minutos

### 6. Verificar

Una vez desplegado, verás:

- ✅ Estado: **Live**
- 🔗 URL: \`https://landing-page-generator-xxxx.onrender.com\`

Haz clic en la URL para abrir tu aplicación.

## 🔄 Actualizaciones Automáticas

Render está configurado para redesplegar automáticamente cuando hagas push a la rama \`main\`:

\`\`\`bash
# Hacer cambios en tu código
git add .
git commit -m "Descripción de los cambios"
git push

# Render detectará el push y redesplegará automáticamente
\`\`\`

## 🐛 Troubleshooting

### El servicio no inicia

1. Ve a **Logs** en el dashboard de Render
2. Busca errores relacionados con:
   - \`OPENAI_API_KEY\` no definida
   - Errores de Docker build
   - Puerto incorrecto

### Error: "insufficient_quota"

- Verifica que tu cuenta de OpenAI tenga créditos
- Ve a [https://platform.openai.com/account/billing](https://platform.openai.com/account/billing)

### El servicio está lento

- En el plan Free, Render suspende el servicio después de 15 minutos de inactividad
- La primera petición después de la suspensión tarda ~30 segundos en responder
- **Solución**: Upgrade a un plan de pago ($7/mes) para mantenerlo siempre activo

## 💰 Costos

### Render Free Tier

- ✅ **Gratis**: 750 horas/mes
- ⚠️ Suspensión automática después de 15 min de inactividad
- 🔄 Reactivación automática (tarda ~30 seg)

### OpenAI API

Por cada landing page generada:
- **GPT-4**: ~$0.03 - $0.12
- **GPT-3.5-turbo**: ~$0.002 - $0.008

## 📊 Monitoreo

En el dashboard de Render puedes ver:

- **Logs**: Logs en tiempo real
- **Metrics**: CPU, memoria, requests
- **Events**: Historial de despliegues

## 🔒 Seguridad

### Variables de Entorno

- ✅ Las variables de entorno están encriptadas en Render
- ✅ No se exponen en los logs
- ✅ Solo son accesibles por tu servicio

### HTTPS

- ✅ Render proporciona HTTPS automáticamente
- ✅ Certificado SSL gratuito

## 🎯 Próximos Pasos

1. **Dominio Personalizado**: Conecta tu propio dominio en Render
2. **Monitoreo**: Configura alertas para errores
3. **Escalado**: Upgrade al plan de pago si necesitas más recursos
4. **CI/CD**: Configura tests automáticos antes del deploy

## 📞 Soporte

- [Documentación de Render](https://render.com/docs)
- [Community Forum](https://community.render.com/)
- [Status Page](https://status.render.com/)

---

✅ **¡Listo!** Tu aplicación está desplegada y accesible públicamente.
