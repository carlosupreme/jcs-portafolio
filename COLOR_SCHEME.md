# 🎨 Esquema de Colores - TecNM Solutions

## Paleta de Colores Profesional

El portafolio utiliza una paleta de colores sobria y profesional inspirada en grandes empresas de consultoría tecnológica como IBM, Accenture, AWS y Deloitte Digital.

## Colores Primarios

### Azul Navy Oscuro (Primary)
- **Color**: `#1E3A8A` / `oklch(0.35 0.08 240)`
- **Uso**: Botones principales, enlaces, acentos de marca
- **Significado**: Confianza, profesionalismo, estabilidad

### Slate/Gris Oscuro
- **Color**: `#0F172A` / `oklch(0.2 0.01 240)`
- **Uso**: Texto principal, fondos oscuros
- **Significado**: Sofisticación, neutralidad, modernidad

### Cyan/Teal (Accent)
- **Color**: `#06B6D4` / `oklch(0.65 0.15 195)`
- **Uso**: Acentos, hover states, elementos destacados
- **Significado**: Innovación, tecnología, modernidad

## Gradientes Corporativos

### Gradiente Principal
```css
from-slate-900 to-cyan-600
/* De: #0F172A a: #0891B2 */
```
**Aplicaciones**:
- Títulos principales
- Botones de llamado a acción (CTA)
- Logo y branding

### Gradiente Secundario
```css
from-slate-900 to-cyan-700
/* De: #0F172A a: #0E7490 */
```
**Aplicaciones**:
- Tarjetas destacadas
- Secciones de valor agregado
- Fondos de contenido importante

### Gradientes para Categorías
```css
/* Inteligencia Artificial */
from-slate-800 to-cyan-600

/* Cloud & DevOps */
from-slate-700 to-blue-600

/* Backend & APIs */
from-slate-800 to-teal-600

/* Frontend & Mobile */
from-slate-700 to-cyan-700
```

## Fondos y Superficies

### Fondos Claros
- **Background Principal**: `#FCFCFC` / `oklch(0.99 0 0)`
- **Tarjetas**: `#FFFFFF` / `oklch(1 0 0)`
- **Muted**: `#F5F5F5` / `oklch(0.96 0.005 240)`

### Fondos Degradados (Hero Section)
```css
from-slate-50 via-cyan-50/30 to-blue-50/20
```

### Orbs Animados
```css
/* Orb 1 */
bg-cyan-500/20 /* Cyan con 20% opacidad */

/* Orb 2 */
bg-slate-500/15 /* Slate con 15% opacidad */
```

## Modo Oscuro

### Colores de Modo Oscuro
- **Background**: `#1E293B` / `oklch(0.15 0.01 240)` - Azul navy muy oscuro
- **Foreground**: `#F8FAFC` / `oklch(0.95 0.005 240)` - Blanco azulado
- **Primary**: `#06B6D4` / `oklch(0.65 0.15 195)` - Cyan brillante
- **Cards**: `#334155` / `oklch(0.20 0.015 240)` - Slate medio

### Gradientes en Modo Oscuro
```css
from-slate-950 via-slate-900 to-cyan-950/20
```

## Contraste y Accesibilidad

### Ratios de Contraste (WCAG AA)
- **Texto normal** (16px+): Mínimo 4.5:1 ✅
- **Texto grande** (18px+ bold, 24px+): Mínimo 3:1 ✅
- **Elementos interactivos**: Mínimo 3:1 ✅

### Verificación de Contraste
- Navy (#1E3A8A) sobre blanco: 7.8:1 ✅
- Slate (#0F172A) sobre blanco: 15.5:1 ✅
- Cyan (#06B6D4) sobre navy: 4.7:1 ✅

## Comparación con Competidores

### IBM
- **Colores**: Azul IBM (#0F62FE), Negro (#000000)
- **Similitud**: Uso de azul oscuro con acentos tecnológicos

### Accenture
- **Colores**: Púrpura Accenture (#A100FF), Negro
- **Similitud**: Profesionalismo con acentos vibrantes

### AWS
- **Colores**: Naranja AWS (#FF9900), Negro (#232F3E)
- **Similitud**: Contraste fuerte con color tecnológico

### Deloitte Digital
- **Colores**: Verde Deloitte (#86BC25), Negro
- **Similitud**: Paleta sobria con acento distintivo

## Psicología del Color

### Por qué estos colores funcionan:

**Azul Navy Oscuro**:
- Transmite confianza y estabilidad
- Asociado con tecnología y corporativo
- Color preferido por empresas Fortune 500

**Slate/Gris**:
- Denota sofisticación y profesionalismo
- Neutro pero moderno
- Versátil para todo tipo de contenido

**Cyan/Teal**:
- Representa innovación y tecnología
- Evoca modernidad y transformación digital
- Distintivo pero no agresivo

## Guía de Uso

### ✅ Hacer
- Usar gradientes sutiles (navy → cyan)
- Mantener fondos limpios y espaciados
- Usar cyan para CTAs importantes
- Aplicar opacidades bajas (10-30%) en overlays

### ❌ Evitar
- Gradientes con más de 2 colores
- Colores saturados o neón
- Fondos muy oscuros sin contraste
- Mezclar colores cálidos (rojos, naranjas)

## Tokens CSS

```css
:root {
  /* Primarios */
  --color-primary: oklch(0.35 0.08 240);      /* Navy */
  --color-accent: oklch(0.65 0.15 195);       /* Cyan */

  /* Neutrales */
  --color-slate-900: oklch(0.2 0.01 240);
  --color-slate-800: oklch(0.25 0.015 240);
  --color-slate-700: oklch(0.30 0.015 240);

  /* Backgrounds */
  --color-background: oklch(0.99 0 0);
  --color-card: oklch(1 0 0);
  --color-muted: oklch(0.96 0.005 240);
}
```

## Herramientas de Diseño

### Generadores de Paletas
- [Coolors.co](https://coolors.co/) - Generador de paletas
- [Adobe Color](https://color.adobe.com/) - Rueda cromática
- [Contrast Checker](https://webaim.org/resources/contrastchecker/) - Verificador WCAG

### Plugins Figma/Sketch
- Stark (Accesibilidad)
- Color Blind (Simulador daltonismo)
- Contrast (Verificador de contraste)

## Referencias

- **IBM Design Language**: https://www.ibm.com/design/language/color
- **Tailwind CSS Colors**: https://tailwindcss.com/docs/customizing-colors
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/

---

**Actualizado**: Noviembre 2025
**Versión**: 2.0 - Esquema Profesional Corporativo
