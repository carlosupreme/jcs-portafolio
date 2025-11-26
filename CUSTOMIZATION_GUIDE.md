# 🎨 Guía de Personalización - TecNM Solutions

## 📝 Contenido Esencial a Actualizar

### 1. Información de Contacto

**Archivo**: `src/components/sections/Contact.tsx`

Actualiza:
- Email de contacto
- Número de teléfono
- Dirección física
- Enlaces a redes sociales (LinkedIn, GitHub, etc.)

### 2. Nombre de la Empresa

**Archivos a actualizar**:
- `src/components/layout/Navbar.tsx` (línea 39): Logo en el navbar
- `src/components/layout/Footer.tsx` (línea 37): Logo en el footer
- `index.html`: Meta tags y título
- `package.json`: Nombre del proyecto

### 3. Servicios y Tecnologías

**Servicios** (`src/components/sections/Services.tsx`):
- Agrega o modifica los servicios que ofrecen
- Actualiza descripciones y características
- Ajusta iconos según corresponda

**Tecnologías** (`src/components/sections/Technologies.tsx`):
- Lista las tecnologías que realmente usan
- Organiza por categorías relevantes
- Mantén actualizado con nuevas herramientas

### 4. Estadísticas y Métricas

**Archivo**: `src/components/sections/Hero.tsx`

Actualiza las estadísticas en la sección Hero:
- Porcentaje de integración de IA
- Ahorro promedio de clientes
- Disponibilidad de soporte

## 🎨 Personalización Visual

### Colores del Tema

**Archivo**: `src/index.css`

El sitio usa un esquema de colores azul-púrpura. Para cambiarlo:

```css
/* Busca los gradients en los componentes */
from-blue-600 to-purple-600
/* Y cámbialos por tus colores preferidos */
from-green-600 to-teal-600
```

### Animaciones

Para ajustar velocidades de animación, busca:
- `duration-300`, `duration-500`, `duration-700` en los componentes
- `animate-pulse`, `animate-bounce` en Hero.tsx

### Fuentes

Agrega fuentes personalizadas en `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Tu+Fuente&display=swap" rel="stylesheet">
```

Luego actualiza en `src/index.css`:

```css
body {
  font-family: 'Tu Fuente', sans-serif;
}
```

## 📧 Integración de Formulario de Contacto

### Opción 1: EmailJS (Gratis)

1. Crea cuenta en [EmailJS](https://www.emailjs.com/)
2. Instala el paquete:
```bash
pnpm add @emailjs/browser
```

3. Actualiza `Contact.tsx`:
```typescript
import emailjs from '@emailjs/browser'

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()

  emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    formData,
    'YOUR_PUBLIC_KEY'
  ).then(
    (result) => {
      alert('¡Mensaje enviado!')
    },
    (error) => {
      alert('Error al enviar')
    }
  )
}
```

### Opción 2: API Propia

Crea tu backend y actualiza la función `handleSubmit` para hacer fetch a tu API.

### Opción 3: Servicios de Terceros

- **Formspree**: https://formspree.io/
- **Netlify Forms**: Si despliegas en Netlify
- **Getform**: https://getform.io/

## 🚀 Mejoras Recomendadas

### 1. Sección de Proyectos/Portfolio

Crea `src/components/sections/Projects.tsx`:

```typescript
export function Projects() {
  const projects = [
    {
      title: 'Sistema ERP para Empresa X',
      description: 'Sistema completo con IA',
      image: '/projects/erp.jpg',
      tags: ['React', 'Python', 'IA'],
      link: '#'
    },
    // Más proyectos...
  ]

  return (
    <section id="projects" className="py-20">
      {/* Renderiza tus proyectos */}
    </section>
  )
}
```

### 2. Testimonios de Clientes

Agrega testimonios reales de clientes satisfechos para generar confianza.

### 3. Blog/Artículos

Considera agregar un blog técnico para:
- Mejorar SEO
- Demostrar expertise
- Atraer tráfico orgánico

### 4. Analytics

Integra Google Analytics o Plausible:

**Google Analytics**:
```typescript
// src/main.tsx
import ReactGA from 'react-ga4'

ReactGA.initialize('G-XXXXXXXXXX')
```

### 5. SEO

**Actualiza `index.html`**:
```html
<title>TecNM Solutions - Desarrollo de Software con IA en Oaxaca</title>
<meta name="description" content="Desarrollo de sistemas empresariales con IA...">
<meta property="og:title" content="TecNM Solutions">
<meta property="og:description" content="...">
<meta property="og:image" content="/og-image.jpg">
```

**Crea `public/robots.txt`**:
```
User-agent: *
Allow: /
Sitemap: https://tudominio.com/sitemap.xml
```

### 6. Chatbot de IA

Ya que se especializan en IA, considera agregar un chatbot:

```bash
pnpm add @nlux/react
```

## 🌐 Internacionalización (i18n)

Para soporte multiidioma:

```bash
pnpm add react-i18next i18next
```

Estructura recomendada:
```
src/
  locales/
    en/
      translation.json
    es/
      translation.json
```

## 📊 Optimización de Performance

### Lazy Loading de Imágenes

```typescript
<img loading="lazy" src="..." alt="..." />
```

### Code Splitting

```typescript
import { lazy, Suspense } from 'react'

const Projects = lazy(() => import('./sections/Projects'))

// En App.tsx
<Suspense fallback={<Loading />}>
  <Projects />
</Suspense>
```

### Optimizar Imágenes

- Usa formato WebP
- Comprime imágenes con TinyPNG
- Considera usar un CDN

## 🔒 Seguridad

### Variables de Entorno

Nunca incluyas secretos en el código. Usa variables de entorno:

```typescript
const API_KEY = import.meta.env.VITE_API_KEY
```

### Headers de Seguridad

Si despliegas en Vercel, crea `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

## 📱 PWA (Progressive Web App)

Para convertir el sitio en PWA:

```bash
pnpm add vite-plugin-pwa -D
```

Actualiza `vite.config.ts`:
```typescript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt'],
      manifest: {
        name: 'TecNM Solutions',
        short_name: 'TecNM',
        description: 'Soluciones tecnológicas con IA',
        theme_color: '#2563eb',
        icons: [
          {
            src: 'icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

## 🎯 Próximos Pasos

1. ✅ Personaliza toda la información de contacto
2. ✅ Agrega proyectos reales completados
3. ✅ Integra formulario de contacto funcional
4. ✅ Configura analytics
5. ✅ Optimiza SEO
6. ✅ Agrega testimonios de clientes
7. ✅ Crea contenido de blog
8. ✅ Implementa chatbot de IA
9. ✅ Configura dominio personalizado
10. ✅ Deploy a producción

---

**¿Necesitas ayuda?** Revisa la documentación de cada tecnología o contacta al equipo de desarrollo.
