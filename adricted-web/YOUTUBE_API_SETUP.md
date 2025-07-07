# Configuración de la API de YouTube

Este componente utiliza la API de YouTube Data v3 para mostrar información de tu canal y videos.

## Pasos para configurar:

### 1. Crear un proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Anota el ID del proyecto

### 2. Habilitar la YouTube Data API v3

1. En el menú lateral, ve a "APIs y servicios" > "Biblioteca"
2. Busca "YouTube Data API v3"
3. Haz clic en "Habilitar"

### 3. Crear credenciales (API Key)

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en "Crear credenciales" > "Clave de API"
3. Copia la API Key generada

### 4. Obtener tu Channel ID

**Opción 1: Desde la URL del canal**
- Ve a tu canal de YouTube
- La URL será algo como: `https://www.youtube.com/channel/UCxxxxxxxxxxxxx`
- El Channel ID es la parte después de `/channel/`

**Opción 2: Desde el código fuente**
- Ve a tu canal de YouTube
- Haz clic derecho > "Ver código fuente"
- Busca `"channelId":"UCxxxxxxxxxxxxx"`

**Opción 3: Desde la configuración**
- Ve a tu canal de YouTube
- Haz clic en "Configuración del canal"
- En "Información básica" encontrarás el Channel ID

### 5. Configurar el componente

1. Abre el archivo `src/app/components/youtube/youtube.config.ts`
2. Reemplaza los valores:

```typescript
export const YOUTUBE_CONFIG = {
  API_KEY: 'TU_API_KEY_REAL_AQUI',
  CHANNEL_ID: 'TU_CHANNEL_ID_REAL_AQUI',
  CHANNEL_USERNAME: 'adricted' // sin el @
};
```

### 6. Restricciones de seguridad (Recomendado)

Para mayor seguridad, configura restricciones en tu API Key:

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en tu API Key
3. En "Restricciones de aplicación", selecciona "Sitios web"
4. Agrega tu dominio (ej: `https://tudominio.com`)
5. En "Restricciones de API", selecciona "YouTube Data API v3"

## Funcionalidades del componente

- **Información del canal**: Suscriptores, videos, visualizaciones
- **Últimos videos**: Grid con thumbnails y enlaces
- **Diseño responsive**: Se adapta a móviles, tablets y desktop
- **Estados de carga**: Loading y error states
- **Colores de YouTube**: Tema rojo característico de YouTube

## Límites de la API

- **Cuota gratuita**: 10,000 unidades por día
- **Cada llamada**: Consume entre 1-5 unidades
- **Videos por página**: Máximo 50 videos por llamada

## Solución de problemas

### Error 403 (Forbidden)
- Verifica que la API Key sea correcta
- Asegúrate de que la YouTube Data API v3 esté habilitada
- Revisa las restricciones de la API Key

### Error 400 (Bad Request)
- Verifica que el Channel ID sea correcto
- Asegúrate de que el username sea válido

### No se cargan los videos
- Verifica que el canal tenga videos públicos
- Revisa la consola del navegador para errores específicos 