# 📱 Phone Zone | Landing de Celulares

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/PWA-Instalable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" />
</p>

<p align="center">
  <b>📱 Descubre el celular ideal para ti: gama de entrada, media o alta, todo en un solo lugar.</b>
</p>

---

## 🌐 Demo del proyecto

🚀 **Visita y explora la página web:**

👉 [Phone Zone - Ver proyecto en línea](https://TU_USUARIO.github.io/T1_react/)

> Reemplaza `TU_USUARIO` por tu usuario de GitHub.

---

## 👤 Información del aprendiz

| Campo | Información |
|---|---|
| **Nombre** | Jacobo Paniagua Valencia |
| **Ficha** | 3494620 |
| **Programa de formación** | Análisis y Desarrollo de Software |
| **Actividad** | Taller 1 - React |

---

## 📌 Descripción del proyecto

**Phone Zone** es una aplicación web desarrollada con React, enfocada en la presentación de celulares según su gama y sus características principales.

El objetivo del proyecto es ofrecer una interfaz moderna, clara y organizada donde el usuario pueda conocer las diferentes gamas de smartphones (entrada, media y alta) y las características más importantes de un celular, como la pantalla, la cámara y la batería.

En el desarrollo se aplicaron componentes reutilizables, una organización modular por funcionalidades, navegación entre páginas con React Router y consumo de una API externa.

El proyecto también incluye una sección de autenticación con vistas de inicio de sesión, registro y recuperación de contraseña.

## ✨ Características principales

- 📱 **Catálogo por gamas:** gama de entrada, gama media y gama alta.
- 🔎 **Secciones de características:** pantallas, cámaras y batería.
- 🔐 **Módulo de autenticación:** inicio de sesión, registro y recuperación de contraseña.
- 🧪 **Consumo de API:** búsqueda y paginación de personajes con la API de Rick and Morty.
- 🧩 **Uso de props:** componente de ejemplo que envía información entre componentes.
- 🧭 **Navegación con rutas:** varias páginas sin recargar el navegador.
- ⚡ **Carga diferida (lazy loading):** las páginas secundarias se descargan solo cuando se visitan.
- 📲 **PWA:** la aplicación se puede instalar y funciona sin conexión.
- 📱 **Diseño adaptable:** se ve bien en computador, tablet y celular gracias a Bootstrap.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso dentro del proyecto |
|---|---|
| ⚛️ React 19 | Biblioteca principal para construir la interfaz por componentes. |
| 🟨 JavaScript (ES6+) | Lenguaje usado para la lógica de la aplicación. |
| ⚡ Vite 8 | Servidor de desarrollo y compilación del proyecto. |
| 🎨 Bootstrap 5 | Framework CSS para el diseño y la maquetación responsive. |
| 🧭 React Router DOM | Manejo de rutas y navegación entre vistas. |
| 📲 Vite PWA | Convierte la aplicación en una Progressive Web App instalable. |
| 🔍 ESLint | Análisis del código para detectar errores y malas prácticas. |
| 🚀 gh-pages | Publicación automática de la carpeta `dist` en GitHub Pages. |
| 🐙 Git y GitHub | Control de versiones y alojamiento del repositorio. |
| 🌐 GitHub Pages | Plataforma donde se publica la aplicación web. |

## 🧩 Conceptos de React aplicados

- **Componentes funcionales:** la aplicación se divide en partes independientes y reutilizables (Header, Main, Footer, etc.).
- **JSX:** combina estructuras parecidas a HTML con código JavaScript.
- **Props:** permiten enviar información de un componente a otro.
- **Estado (`useState`):** guarda datos que cambian, como la búsqueda o la página actual.
- **Efectos (`useEffect`):** ejecutan código al cargar o actualizar un componente, como pedir datos a una API.
- **Renderizado de listas (`map`):** genera elementos de la interfaz a partir de arreglos de datos.
- **Enrutamiento:** `BrowserRouter`, `Routes`, `Route` y `Link` para la navegación.
- **Carga diferida:** `lazy` y `Suspense` para cargar páginas bajo demanda.

## 🗺️ Rutas de la aplicación

| Ruta | Página |
|---|---|
| `/` | Página principal (landing de celulares) |
| `/login` | Inicio de sesión |
| `/registrar` | Registro de usuario |
| `/recuperarcontra` | Recuperar contraseña |
| `/rickandmorty` | Consumo de la API de Rick and Morty |
| `/prop` | Ejemplo de uso de props |

## 📁 Estructura del proyecto

El proyecto utiliza una arquitectura modular basada en funcionalidades (*Feature-Based Architecture*).

```text
T1_react/
│
├── public/                       # Recursos públicos (imágenes e íconos de la PWA)
│   ├── favicon.svg
│   ├── phone-1.svg ... phone-3.svg
│   ├── phone-feat-1.svg ... phone-feat-3.svg
│   └── pwa-192.png / pwa-512.png / pwa-512-maskable.png
│
├── src/
│   ├── features/
│   │   ├── auth/                 # Módulo de autenticación
│   │   │   └── components/
│   │   │       ├── Contrasena.jsx
│   │   │       ├── Login.jsx
│   │   │       └── Registrer.jsx
│   │   │
│   │   └── landing/              # Página principal
│   │       └── components/
│   │           ├── Footer.jsx
│   │           ├── Header.jsx
│   │           ├── Main.jsx
│   │           ├── Props.jsx
│   │           └── Rickandmorty.jsx
│   │
│   ├── App.jsx                   # Componente principal y rutas
│   └── main.jsx                  # Punto de entrada de React
│
├── .gitignore                    # Archivos ignorados por Git
├── eslint.config.js              # Configuración de ESLint
├── index.html                    # Documento HTML principal
├── package.json                  # Dependencias y scripts
├── package-lock.json             # Versiones exactas de las dependencias
├── vite.config.js                # Configuración de Vite y de la PWA
└── README.md                     # Documentación del proyecto
```

### 🔎 Explicación de la estructura

**📂 public** — Imágenes e íconos que se sirven tal cual, sin procesar.

**📂 src/features** — Carpeta principal de funcionalidades, organizada por módulos:

- **auth:** vistas de inicio de sesión, registro y recuperación de contraseña.
- **landing:** encabezado, contenido principal, pie de página y páginas de práctica (API y props).

**📄 App.jsx** — Define la estructura general (Header, contenido y Footer) y las rutas.

**📄 main.jsx** — Punto de entrada: monta la aplicación React en `index.html`.

### ⚙️ Archivos de configuración

| Archivo | Descripción |
|---|---|
| `index.html` | Documento HTML donde se monta la aplicación. |
| `package.json` | Información del proyecto, dependencias y scripts. |
| `package-lock.json` | Versiones exactas de las dependencias instaladas. |
| `vite.config.js` | Configuración de Vite, la ruta base (`base`) y la PWA. |
| `eslint.config.js` | Reglas de ESLint. |
| `.gitignore` | Carpetas que Git no sube (`node_modules`, `dist`). |

## 💻 Ejecutar el proyecto en local

**Requisitos:** [Node.js](https://nodejs.org/) 20 o superior y Git.

1. Clonar el repositorio:

```bash
git clone https://github.com/TU_USUARIO/T1_react.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd T1_react
```

3. Instalar las dependencias:

```bash
npm install
```

> Si aparece un aviso de *vulnerabilities*, no es un error: el proyecto funciona igual. No ejecutes `npm audit fix --force`, porque puede romper las versiones de las librerías.

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que aparece en la terminal (por defecto `http://localhost:5173/`).

### 📜 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Compila el proyecto en la carpeta `dist`. |
| `npm run preview` | Muestra la versión compilada en local. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run deploy` | Compila y publica el proyecto en GitHub Pages. |

## 🚀 Despliegue en GitHub Pages

La aplicación se publica con **GitHub Pages** usando el paquete `gh-pages`, que sube la carpeta `dist` a una rama llamada `gh-pages`.

### 1. Configurar la ruta base

En `vite.config.js`, la constante `BASE` debe tener el nombre **exacto** del repositorio (respetando mayúsculas y minúsculas), con una barra al inicio y al final:

```js
const BASE = '/T1_react/'
```

### 2. Subir el código a GitHub

Crear un repositorio vacío en GitHub llamado `T1_react` (sin README) y ejecutar en la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Taller 1 React - Phone Zone"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/T1_react.git
git push -u origin main
```

### 3. Publicar

```bash
npm run deploy
```

Este comando ejecuta `npm run build` y luego sube la carpeta `dist` a la rama `gh-pages`. Al final debe aparecer el mensaje `Published`.

### 4. Activar GitHub Pages

En el repositorio de GitHub: **Settings → Pages → Build and deployment**

- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `(root)` → **Save**

Después de uno o dos minutos la página queda disponible en:

🔗 **https://TU_USUARIO.github.io/T1_react/**

### 🔄 Actualizar la página publicada

Cada vez que se hagan cambios:

```bash
git add .
git commit -m "Descripción del cambio"
git push
npm run deploy
```

### 🧯 Solución de problemas

| Problema | Solución |
|---|---|
| La página sale en blanco | Revisar que `BASE` en `vite.config.js` sea igual al nombre del repositorio. |
| Error 404 al recargar una ruta | El script `build` copia `index.html` como `404.html`; volver a ejecutar `npm run deploy`. |
| No se ven los cambios | Esperar unos minutos y recargar con `Ctrl + F5` (la PWA guarda una copia en caché). |
| `gh-pages` pide autenticación | Iniciar sesión en Git con la cuenta de GitHub dueña del repositorio. |

---

<p align="center">
  <b>📱 PHONE ZONE</b>
  <br/>
  Tecnología móvil a tu alcance.
  <br/><br/>
  Desarrollado por <b>Jacobo Paniagua Valencia</b> · Ficha 3494620
  <br/>
  Análisis y Desarrollo de Software
  <br/><br/>
  Hecho con ⚛️ React y ⚡ Vite.
</p>
