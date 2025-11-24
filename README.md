# METI - Asistente de Reuniones con IA

![METI](https://img.shields.io/badge/METI-Asistente%20de%20Reuniones-0066FF)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)

## ¿Qué es METI?

**METI** es tu asistente de reuniones completamente automatizado que transforma grabaciones de audio en notas profesionales mediante inteligencia artificial. Sin apps externas, sin suscripciones adicionales, sin hardware especial.

## 🚀 Cómo funciona

1. **Graba** - Captura tu reunión desde tu iPhone con Notas de Voz
2. **Envía** - Comparte el audio al Atajo de iOS "Reunión AI"
3. **Procesa** - METI transcribe con OpenAI Whisper y analiza con GPT-4
4. **Recibe** - Obtén un resumen profesional por correo automáticamente

## ✨ Características

- ✅ **Sin apps externas** - Funciona con tu iPhone sin software adicional
- ✅ **Automatización total** - Del audio al correo sin pasos manuales
- ✅ **Transcripción precisa** - Powered by OpenAI Whisper
- ✅ **Análisis inteligente** - GPT-4 genera resúmenes profesionales
- ✅ **Envío automático** - Recibe notas formateadas por correo
- ✅ **100% personalizable** - Tu propia infraestructura, tu control

## 📋 Lo que genera METI

Cada reunión procesada incluye:

- **Resumen ejecutivo** - Síntesis de puntos clave
- **Puntos tratados** - Temas discutidos detalladamente
- **Decisiones tomadas** - Acuerdos y resoluciones
- **Tareas asignadas** - Action items con responsables
- **Riesgos identificados** - Alertas y preocupaciones
- **Próximos pasos** - Plan de acción siguiente
- **Transcripción completa** - Texto íntegro del audio

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 16.0** - Framework React con App Router
- **React 19.2** - Biblioteca UI
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Estilos utility-first
- **Shadcn/UI** - Componentes reutilizables

### Backend & Servicios
- **Supabase** - Base de datos y autenticación
- **Supabase Edge Functions** - Procesamiento serverless
- **OpenAI Whisper** - Transcripción de audio
- **OpenAI GPT-4** - Análisis y generación de resúmenes
- **Brevo/Resend** - Envío de correos

### Integración
- **iPhone Shortcuts** - Automatización iOS nativa
- **React Dropzone** - Upload de archivos

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ o superior
- npm/pnpm/yarn
- Cuenta Supabase
- API Key de OpenAI
- Cuenta Brevo/Resend para emails

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/meti-app.git
cd meti-app
```

2. **Instalar dependencias**
```bash
npm install
# o
pnpm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_publica

# OpenAI
OPENAI_API_KEY=tu_clave_openai

# Email
EMAIL_API_KEY=tu_clave_email
EMAIL_FROM=noreply@meti.app

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Ejecutar servidor de desarrollo**
```bash
npm run dev
```

5. **Abrir en navegador**
```
http://localhost:3000
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Construye para producción
npm run start    # Inicia servidor de producción
npm run lint     # Ejecuta linter
```

## 📱 Configurar Atajo de iOS

1. Abre la app **Shortcuts** en tu iPhone
2. Crea un nuevo Atajo llamado **"Reunión AI"**
3. Agrega las siguientes acciones:
   - **Get File** - Selecciona el archivo de audio
   - **Get Contents of File** - Obtiene los datos RAW
   - **Get Contents of URL** - POST a `https://tu-dominio.com/api/process-audio`
   - **Headers**: `Content-Type: audio/m4a`
   - **Body**: Contenido del archivo

4. Comparte cualquier audio al atajo y METI lo procesará automáticamente

## 🗂️ Estructura del Proyecto

```
meti/
├── app/
│   ├── (auth)/           # Páginas de autenticación
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/      # Páginas protegidas
│   │   ├── page.tsx      # Dashboard principal
│   │   ├── upload/       # Subir audio
│   │   ├── profile/      # Perfil de usuario
│   │   └── settings/     # Configuración
│   ├── api/              # API Routes
│   ├── layout.tsx        # Layout raíz
│   └── globals.css       # Estilos globales
├── components/           # Componentes React
│   ├── ui/              # Componentes UI base
│   └── app-sidebar.tsx  # Sidebar principal
├── lib/                 # Utilidades
│   ├── utils.ts
│   └── supabase/        # Cliente Supabase
├── public/              # Assets estáticos
└── supabase/            # Edge Functions
```

## 🚀 Despliegue

### Vercel (Recomendado)

1. Push a GitHub/GitLab
2. Conecta con Vercel
3. Configura variables de entorno
4. Deploy automático

### Otras plataformas

Compatible con cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 🔐 Seguridad

- ✅ Autenticación con Supabase Auth
- ✅ Row Level Security (RLS) en base de datos
- ✅ Validación de archivos server-side
- ✅ Rate limiting en API endpoints
- ✅ Sanitización de inputs

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva funcionalidad'`)
4. Push al Branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

## 📧 Soporte

- **Email**: soporte@meti.app
- **Documentación**: [docs.meti.app](https://docs.meti.app)
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/meti-app/issues)

## 🙏 Agradecimientos

- OpenAI por Whisper y GPT-4
- Supabase por la infraestructura
- Vercel por Next.js
- Shadcn por los componentes UI

---

**Hecho con ❤️ por el equipo METI**
