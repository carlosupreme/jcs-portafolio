# 🚀 JCS - Portafolio Corporativo

Portafolio web profesional para JCS, una startup tecnológica especializada en soluciones con inteligencia artificial, infraestructura en la nube y automatización.

## ✨ Características

- 🎨 **Diseño Moderno y Profesional**: Interfaz elegante con animaciones suaves
- 📱 **Totalmente Responsive**: Optimizado para todos los dispositivos
- ⚡ **Alto Rendimiento**: Construido con las últimas tecnologías
- 🎯 **Enfocado en Conversión**: Diseñado para atraer clientes empresariales
- 🌐 **Smooth Scrolling**: Navegación fluida entre secciones
- 🎨 **Tema de Colores Profesional**: Gradientes azul-púrpura atractivos

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 📋 Secciones del Sitio

1. **Hero/Landing**: Presentación impactante con CTAs claros
2. **Sobre Nosotros**: Historia y filosofía de la empresa
3. **Experiencia**: Portfolio de clientes (JBG Cargo, Psicología para la Vida, Tintorería Tacuba, DYC, Ventas Móvil)
4. **Servicios**: Catálogo completo de soluciones tecnológicas
5. **Propuesta de Valor**: Beneficios y modelos de pago flexibles
6. **Tecnologías**: Stack tecnológico y herramientas utilizadas
7. **Contacto**: Formulario de contacto y información de comunicación

## 🚀 Inicio Rápido

### Prerequisitos

- Node.js 18+
- pnpm (recomendado) o npm

### Instalación

```bash
# Clonar el repositorio
git clone <tu-repositorio>

# Navegar al directorio
cd portafolio

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm run dev
```

El sitio estará disponible en `http://localhost:5173` (o el puerto que indique la consola).

### Scripts Disponibles

```bash
# Desarrollo
pnpm run dev

# Build para producción
pnpm run build

# Preview del build
pnpm run preview

# Linting
pnpm run lint
```

## 📦 Build para Producción

```bash
# Crear build optimizado
pnpm run build

# Los archivos estarán en la carpeta /dist
```

## 🎨 Personalización

### Colores y Temas

Los colores están definidos en `src/index.css`. El sitio usa el sistema de colores de Tailwind CSS 4 con variables CSS personalizadas.

### Contenido

Para personalizar el contenido:

- **Información de contacto**: `src/components/sections/Contact.tsx`
- **Servicios**: `src/components/sections/Services.tsx`
- **Tecnologías**: `src/components/sections/Technologies.tsx`
- **Sobre Nosotros**: `src/components/sections/About.tsx`

### Componentes

Los componentes reutilizables están en `src/components/ui/`. Estos están basados en shadcn/ui y son completamente customizables.

## 🌐 Despliegue

Este sitio puede desplegarse en:

- **Vercel** (recomendado para Vite)
- **Netlify**
- **AWS S3 + CloudFront**
- **Google Cloud Storage**
- Cualquier servicio de hosting estático

### Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📝 Próximas Mejoras

- [ ] Integrar formulario de contacto con backend/email service
- [ ] Agregar sección de casos de éxito/proyectos
- [ ] Implementar blog técnico
- [ ] Agregar testimonios de clientes
- [ ] Modo oscuro automático según preferencia del sistema
- [ ] Animaciones de scroll más avanzadas
- [ ] Métricas y analytics (Google Analytics, etc.)
- [ ] Soporte multiidioma (ES/EN)

## 👥 Equipo

Desarrollado por estudiantes del Tecnológico Nacional de México (TecNM) en Oaxaca.

## 🏆 Clientes

- **JBG Cargo** - Logística internacional (Los Ángeles & México)
- **Psicología para la Vida y del Deporte** - Servicios de salud mental
- **Tintorería Tacuba** - Servicios de lavandería en Oaxaca
- **DYC** - Chatbot con inteligencia artificial
- **Ventas Móvil** - E-commerce y ventas móviles

## 📄 Licencia

Todos los derechos reservados © 2025 JCS

---

Hecho con ❤️ en Oaxaca, México 🇲🇽
