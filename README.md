# 🇪🇸 CCSE Trainer

> Aplicación profesional para practicar y prepararte para la prueba de **Conocimientos Constitucionales y Socioculturales de España** (CCSE).

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

## ✨ Características

### 🎯 Modos de Práctica
- **🎓 Modo Examen**: Prueba completa de 25 preguntas con tiempo límite de 45 minutos
- **🃏 Modo Estudio**: Tarjetas de memoria interactivas sin presión de tiempo
- **📚 Banco de Preguntas**: Explora todas las preguntas organizadas por tarea con respuestas
- **📄 Generación de PDF**: Descarga pruebas en PDF para estudiar offline

### 📊 Sistema Completo de Estadísticas
- Historial de pruebas completadas
- Seguimiento de progreso y puntuaciones
- Análisis detallado de respuestas
- Identificación de áreas de mejora

### 💡 Características Técnicas
- ✅ Progressive Web App (PWA) - Instalable como app nativa
- ✅ Almacenamiento local persistente
- ✅ Diseño responsive (móvil, tablet, escritorio)
- ✅ Interfaz moderna e intuitiva
- ✅ Modo offline con Service Worker
- ✅ Arquitectura Clean Code
- ✅ TypeScript para mayor robustez
- ✅ Componentes reutilizables

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+ y npm

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd ccse-trainer

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3004`

### Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Puerto 3004 (por defecto)
npm run dev:3000         # Puerto 3000
npm run dev:3001         # Puerto 3001
npm run dev:8080         # Puerto 8080
npm run dev:turbo        # Con Turbopack (experimental)

# Producción
npm run build            # Compilar para producción
npm run start            # Iniciar servidor (puerto 3001)
npm run start:3000       # Puerto 3000
npm run start:3002       # Puerto 3002
npm run start:8080       # Puerto 8080

# Mantenimiento
npm run lint             # Ejecutar ESLint
npm run clean            # Limpiar caché
npm run clean:all        # Limpiar y reiniciar
npm run reset            # Reset completo (reinstalar dependencias)
```

## 📁 Estructura del Proyecto

```
ccse-trainer/
│
├── app/                          # Páginas y rutas (Next.js App Router)
│   ├── banco/                   # Banco de preguntas completo
│   │   ├── page.tsx
│   │   └── metadata.ts
│   ├── estudio/                 # Modo estudio con tarjetas
│   │   ├── page.tsx
│   │   └── metadata.ts
│   ├── prueba/                  # Modo examen
│   │   ├── page.tsx
│   │   └── metadata.ts
│   ├── resultado/               # Resultados de la prueba
│   │   ├── page.tsx
│   │   └── metadata.ts
│   ├── revision/                # Revisión antes de finalizar
│   │   ├── page.tsx
│   │   └── metadata.ts
│   ├── layout.tsx              # Layout principal
│   ├── page.tsx                # Página de inicio
│   └── globals.css             # Estilos globales
│
├── components/                  # Componentes reutilizables
│   ├── Alert.tsx               # Componente de alertas
│   ├── Badge.tsx               # Etiquetas y badges
│   ├── Button.tsx              # Botones con variantes
│   ├── Card.tsx                # Tarjetas contenedoras
│   ├── Modal.tsx               # Modales
│   ├── ProgressBar.tsx         # Barras de progreso
│   ├── Timer.tsx               # Temporizador
│   └── index.ts                # Exportaciones centralizadas
│
├── constants/                   # Constantes de la aplicación
│   └── index.ts                # Configuración CCSE, rutas, mensajes
│
├── data/                        # Datos de la aplicación
│   └── questions.json          # Base de datos de preguntas (300+)
│
├── lib/                         # Librerías y utilidades
│   ├── formatters.ts           # Funciones de formateo
│   ├── validators.ts           # Funciones de validación
│   └── helpers.ts              # Utilidades generales
│
├── store/                       # Gestión de estado global
│   └── useCCSEStore.ts         # Store con Zustand + Persist
│
├── types/                       # Definiciones de TypeScript
│   └── index.ts                # Interfaces y tipos
│
├── utils/                       # Utilidades específicas
│   ├── pdfGenerator.ts         # Generación de PDFs
│   └── questionUtils.ts        # Utilidades de preguntas
│
├── public/                      # Archivos estáticos
│   ├── manifest.json           # Configuración PWA
│   ├── sw.js                   # Service Worker
│   ├── icon-192x192.png        # Iconos de la app
│   └── icon-512x512.png
│
├── .gitignore                   # Archivos ignorados por Git
├── eslint.config.mjs           # Configuración ESLint
├── next.config.ts              # Configuración Next.js
├── package.json                # Dependencias y scripts
├── postcss.config.mjs          # Configuración PostCSS
├── tailwind.config.ts          # Configuración Tailwind
├── tsconfig.json               # Configuración TypeScript
└── README.md                   # Este archivo
```

## 🎯 Información de la Prueba CCSE

### Distribución de Preguntas
- **Tarea 1**: Gobierno, legislación y participación ciudadana - **10 preguntas**
- **Tarea 2**: Derechos y deberes fundamentales - **3 preguntas**
- **Tarea 3**: Organización territorial de España. Geografía física y política - **2 preguntas**
- **Tarea 4**: Cultura e historia de España - **3 preguntas**
- **Tarea 5**: Sociedad española - **7 preguntas**

### Requisitos para Aprobar
- **Total de preguntas**: 25
- **Tiempo límite**: 45 minutos
- **Aciertos mínimos**: 15 (60%)

### Tipos de Preguntas
- Opción múltiple (A, B, C)
- Verdadero/Falso

## 🛠️ Stack Tecnológico

### Frontend
- **[Next.js 15](https://nextjs.org/)** - Framework de React con App Router
- **[React 19](https://react.dev/)** - Biblioteca de interfaz de usuario
- **[TypeScript 5](https://www.typescriptlang.org/)** - Tipado estático
- **[Tailwind CSS 3](https://tailwindcss.com/)** - Framework de estilos

### Estado y Datos
- **[Zustand](https://github.com/pmndrs/zustand)** - Gestión de estado ligera
- **Zustand Persist** - Persistencia en localStorage

### UI/UX
- **[Heroicons](https://heroicons.com/)** - Iconos SVG
- **[@headlessui/react](https://headlessui.com/)** - Componentes accesibles

### Utilidades
- **[jsPDF](https://github.com/parallax/jsPDF)** - Generación de PDFs
- **[html2canvas](https://html2canvas.hertzen.com/)** - Renderizado HTML a canvas

### PWA
- **[next-pwa](https://github.com/shadowwalker/next-pwa)** - Progressive Web App

### Herramientas de Desarrollo
- **ESLint** - Linter de JavaScript/TypeScript
- **PostCSS** - Transformaciones CSS
- **Autoprefixer** - Prefijos CSS automáticos

## 🏗️ Arquitectura y Patrones

### Clean Code
El proyecto sigue principios de Clean Code:
- **Separación de responsabilidades**: Componentes, lógica de negocio y utilidades separadas
- **Nombres descriptivos**: Variables y funciones con nombres claros y significativos
- **Funciones puras**: Funciones sin efectos secundarios cuando es posible
- **DRY (Don't Repeat Yourself)**: Código reutilizable y sin duplicación
- **Componentes pequeños**: Componentes con una sola responsabilidad

### Patrones Utilizados
- **Component Composition**: Componentes componibles y reutilizables
- **Custom Hooks**: Hooks personalizados para lógica compartida
- **State Management**: Estado global con Zustand
- **Type Safety**: TypeScript para prevenir errores en tiempo de compilación
- **Constants Pattern**: Constantes centralizadas para valores mágicos

## 📱 Características PWA

- ✅ Instalable en dispositivos móviles y escritorio
- ✅ Funciona offline con caché inteligente
- ✅ Iconos optimizados para todas las plataformas
- ✅ Manifest configurado correctamente
- ✅ Service Worker para mejor rendimiento

## 🔒 Privacidad

- Todos los datos se almacenan localmente en el navegador
- No se envía información a servidores externos
- No se recopilan datos personales
- Control total sobre tus estadísticas

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Este proyecto está abierto a la comunidad.

### Cómo Contribuir:

1. **Fork** el proyecto
2. Crea una **rama** para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add: descripción del cambio'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. Abre un **Pull Request**

Lee nuestro [CONTRIBUTING.md](./CONTRIBUTING.md) para más detalles.

### Áreas donde puedes ayudar:
- 🐛 Reportar bugs
- ✨ Sugerir mejoras
- 📝 Mejorar documentación
- ❓ Revisar y actualizar preguntas
- 💻 Contribuir código
- 🎨 Mejorar UI/UX

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](./LICENSE).

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

## 🙏 Agradecimientos

- Instituto Cervantes por la información oficial de la prueba CCSE
- Comunidad de desarrolladores de Next.js y React
- Todos los contribuidores del proyecto

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:
- Abre un [Issue](https://github.com/tu-usuario/ccse-trainer/issues)
- Contribuye con un Pull Request

---

## ⚖️ Aviso Legal

**IMPORTANTE**: Esta es una aplicación de práctica independiente con fines exclusivamente educativos.

- ❌ **NO** está oficialmente afiliada con el Instituto Cervantes
- ❌ **NO** está asociada con el Gobierno de España
- ❌ **NO** emite certificados oficiales
- ✅ Es una herramienta de **práctica y estudio**
- ✅ Con fines **educativos únicamente**

Para información oficial sobre el examen CCSE, visite:
- **Instituto Cervantes**: https://examenes.cervantes.es/es/ccse/que-es
- **Ministerio**: https://www.inclusion.gob.es/

Ver [LEGAL.md](./LEGAL.md) para el descargo de responsabilidad completo.

---

**Desarrollado con ❤️ por CCSE Trainer para ayudar a aprobar la prueba CCSE 2025**
