# ANIMEVIGO — Tienda Online de Anime (Proyecto Módulo 6)

Aplicación web front-end para la tienda online de cultura anime **ANIMEVIGO** (Vigo), desarrollada con **React**, **TypeScript**, **Tailwind CSS** y la biblioteca de componentes **NextUI (`@nextui-org/react`)** a partir del prototipo diseñado en Figma, y desplegada en producción mediante **GitHub Pages**.

---

## 🌐 URL Pública de la Aplicación

Puedes acceder a la tienda desplegada en producción en el siguiente enlace:
👉 **[https://lucianascotto.github.io/ANIMEVIGOTIENDA-ENTREGA-FINAL/](https://lucianascotto.github.io/ANIMEVIGOTIENDA-ENTREGA-FINAL/)**

---

## 1. Selección y Justificación de la Biblioteca UI

Para el desarrollo de la interfaz se evaluaron **Material UI**, **Radix UI** y **NextUI**, seleccionando finalmente **NextUI (`@nextui-org/react`)** por los siguientes motivos:

- **Integración nativa con Tailwind CSS:** Permite combinar componentes predefinidos con clases utilitarias mediante la propiedad `classNames`, conservando la estética editorial del prototipo original sin conflictos de especificidad CSS.
- **Accesibilidad integrada (React Aria):** Componentes como `Navbar`, `Modal`, `Input` y `RadioGroup` incluyen gestión de foco, navegación por teclado y atributos ARIA de fábrica.
- **Fidelidad visual al diseño en Figma:** A diferencia de Material UI (que impone el sistema visual *Material Design*), NextUI facilita adaptar radios, tipografías personalizadas y la paleta cromática propia de ANIMEVIGO.

---

## 2. Stack Tecnológico

- **Framework:** React 18 + TypeScript
- **Empaquetador:** Vite
- **Biblioteca de Componentes UI:** NextUI (`@nextui-org/react`) + Framer Motion
- **Estilos:** Tailwind CSS v3 + PostCSS
- **Despliegue:** GitHub Pages (`gh-pages`)

---

## 3. Requisitos Previos

Antes de configurar, ejecutar o desplegar el proyecto en un entorno local, asegúrate de tener instalado:

- **Node.js** (versión `18.0` o superior)
- **npm** (versión `9.0` o superior, incluido con Node.js)
- **Git** configurado con acceso al repositorio en GitHub

---

## 4. Documentación de Personalizaciones y Funcionalidad

Para adaptar los componentes estándar de NextUI a la identidad visual definida en Figma para ANIMEVIGO, se implementaron las siguientes vistas y ajustes:

- **Envoltura global (`NextUIProvider`):** Toda la aplicación está encapsulada dentro de `<NextUIProvider>` para habilitar el sistema de temas y transiciones.
- **Barra de navegación (`Navbar` + `Input` + `Badge`):**
  - Personalizada con fondo translúcido crema (`bg-[#f4f0e8]/95`) y borde inferior sutil (`isBordered`).
  - Buscador (`Input`) ajustado mediante `classNames={{ inputWrapper }}` para filtrar productos en tiempo real por nombre o categoría.
  - Contador dinámico `<Badge isInvisible={cartCount === 0}>` en color terracota (`#b5492a`) que muestra las unidades acumuladas en el carrito.
- **Catálogo y tarjetas de producto (`Card` + `Chip` + `Button`):**
  - Filtrado por categorías (*Todos*, *Funkos*, *Camisetas*, *Mangas*).
  - Tarjetas estructuradas con `<CardBody>` y `<CardFooter>`, proporción de imagen 4:5 y etiquetas `<Chip>` superpuestas para novedades y disponibilidad semántica (`En stock` / `Agotado`).
  - Botones de acción (`<Button radius="full">`) en verde bosque (`#173e35`) con transición a terracota (`#b5492a`) y bloqueo automático (`isDisabled={!product.inStock}`) en artículos agotados.
- **Flujo completo de compra (`Modal`, `Input` y `RadioGroup`):**
  - Vista de detalle de producto con selector de cantidad y productos similares.
  - Ventana emergente `<Modal>` de confirmación al añadir artículos.
  - Carrito interactivo inicializado vacío (`[]`) con ajuste de unidades y cálculo automático de subtotales.
  - Formulario de *checkout* con selección de método de entrega (recogida gratis en tienda o envío 24h en Vigo por +4 €), validación de campos obligatorios y pantalla final de confirmación.

---

## 5. Pasos para Ejecutar en Local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/LucianaScotto/ANIMEVIGOTIENDA-ENTREGA-FINAL.git](https://github.com/LucianaScotto/ANIMEVIGOTIENDA-ENTREGA-FINAL.git)
   cd ANIMEVIGOTIENDA-ENTREGA-FINAL
   ANIMEVIGOTIENDA-ENTREGA-FINAL/
├── public/
├── src/
│   ├── App.tsx            # Componentes NextUI, tipado TypeScript, vistas y lógica de estado
│   ├── index.css          # Directivas de Tailwind CSS
│   └── main.jsx           # Punto de entrada de React
├── index.html             # Documento HTML base y carga de tipografías
├── package.json           # Dependencias, homepage y scripts de despliegue (gh-pages)
├── postcss.config.js      # Configuración de PostCSS
├── tailwind.config.js     # Tema personalizado y plugin de NextUI
├── vite.config.ts         # Configuración de Vite con base '/ANIMEVIGOTIENDA-ENTREGA-FINAL/'
└── README.md              # Documentación del proyecto y guía de despliegue