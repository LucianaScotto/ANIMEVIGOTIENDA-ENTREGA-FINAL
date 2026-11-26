# ANIMEVIGO — Implementación de Interfaz con Biblioteca de Componentes UI (Ejercicio 5)

Aplicación web front-end para la tienda online de cultura anime **ANIMEVIGO**, desarrollada con **React**, **TypeScript**, **Tailwind CSS** y la biblioteca de componentes **NextUI (`@nextui-org/react`)** a partir del prototipo diseñado previamente en Figma.

---

## 1. Selección y Justificación de la Biblioteca UI

Para este ejercicio se evaluaron **Material UI**, **Radix UI** y **NextUI**, seleccionando finalmente **NextUI (`@nextui-org/react`)** por los siguientes motivos:

* **Integración nativa con Tailwind CSS:** Permite combinar componentes predefinidos con clases utilitarias mediante la propiedad `classNames`, conservando la estética editorial del prototipo original sin conflictos de especificidad CSS.
* **Accesibilidad integrada (React Aria):** Componentes como `Navbar`, `Modal`, `Input` y `RadioGroup` incluyen gestión de foco, navegación por teclado y atributos ARIA de fábrica.
* **Fidelidad visual al diseño en Figma:** A diferencia de Material UI (que impone el sistema visual *Material Design*), NextUI facilita adaptar radios, tipografías personalizadas y la paleta cromática propia de ANIMEVIGO.

---

## 2. Stack Tecnológico

* **Framework:** React 18 + TypeScript
* **Empaquetador:** Vite
* **Biblioteca de Componentes UI:** NextUI (`@nextui-org/react`) + Framer Motion
* **Estilos:** Tailwind CSS v3 + PostCSS

---

## 3. Requisitos Previos

Antes de configurar o ejecutar el proyecto en un entorno local, asegúrate de tener instalado:

* **Node.js** (versión `18.0` o superior)
* **npm** (versión `9.0` o superior, incluido con Node.js)

---

## 4. Proceso de Configuración desde Cero

Si deseas reproducir la configuración del entorno realizada durante el desarrollo:

1. **Creación del proyecto base con Vite:**
   ```bash
   npm create vite@latest ANIMEVIGOTIENDA -- --template react
   cd ANIMEVIGOTIENDA
Instalación de NextUI, animaciones y Tailwind CSS v3:
Bash

npm install @nextui-org/react framer-motion
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
Configuración de tailwind.config.js:
Se registró el directorio de temas de NextUI en content, se añadieron los colores corporativos de ANIMEVIGO (#f4f0e8 crema, #fcfaf5 papel, #173e35 verde bosque y #b5492a terracota), la familia tipográfica Playfair Display y el plugin nextui().
Configuración de estilos globales (src/index.css) y fuentes (index.html):
Se incluyeron las directivas @tailwind base;, @tailwind components; y @tailwind utilities; en src/index.css, así como la carga de Google Fonts (Playfair Display e Inter) en index.html.
5. Pasos para Ejecutar la Aplicación

Para levantar el proyecto tras descomprimir el archivo .zip:

Abrir una terminal en la carpeta raíz del proyecto (ANIMEVIGOTIENDA, donde se encuentra package.json).
Instalar las dependencias del proyecto:
Bash

npm install
Iniciar el servidor de desarrollo de Vite:
Bash

npm run dev
Abrir en el navegador:
Accede a la URL local mostrada en la terminal (por defecto: http://localhost:5173).
6. Documentación de Personalizaciones Realizadas

Para adaptar los componentes estándar de NextUI a la identidad visual definida en Figma para ANIMEVIGO, se aplicaron los siguientes ajustes:

Envoltura global (NextUIProvider): Toda la aplicación está encapsulada dentro de <NextUIProvider> para habilitar el sistema de temas y transiciones.
Barra de navegación (Navbar + Input + Badge):
Se personalizó con fondo translúcido crema (bg-[#f4f0e8]/95) y borde inferior sutil (isBordered).
Se ajustó el buscador (Input) mediante classNames={{ inputWrapper }} para eliminar la sombra por defecto y aplicar borde redondeado (radius="full").
Se configuró <Badge isInvisible={cartCount === 0}> en color terracota (#b5492a) para mostrar el contador dinámico de unidades únicamente cuando el usuario añade productos.
Tarjetas de producto (Card + Chip + Button):
Se estructuraron con <CardBody> y <CardFooter> manteniendo proporción de imagen 4:5 y efecto de escala al pasar el cursor.
Se superpusieron dos etiquetas <Chip>: una superior izquierda para destacar novedades/últimas piezas y otra superior derecha semántica (color="success" / color="danger") para indicar disponibilidad (En stock / Agotado).
Los botones de acción (<Button radius="full">) utilizan el verde bosque #173e35 con transición a #b5492a y bloqueo automático (isDisabled={!product.inStock}) en artículos sin existencias.
Flujo completo de compra (Modal, Input y RadioGroup):
Se implementó una ventana <Modal> de confirmación al añadir productos, vista de detalle con selector de cantidad, carrito interactivo inicializado vacío ([]) y formulario de pago con validación de campos obligatorios y cálculo dinámico de gastos de envío (0 € recogida en tienda / +4 € entrega en 24h).
7. Estructura del Proyecto Entregado

Plaintext



ANIMEVIGOTIENDA/

├── public/

├── src/

│ ├── App.jsx # Componentes NextUI, vistas y lógica de estado de la tienda

│ ├── index.css # Directivas de Tailwind CSS

│ └── main.jsx # Punto de entrada de React

├── index.html # Documento HTML base y carga de tipografías

├── package.json # Dependencias y scripts de ejecución

├── postcss.config.js # Configuración de PostCSS

├── tailwind.config.js # Tema personalizado y plugin de NextUI

├── vite.config.js # Configuración del servidor Vite

└── README.md # Documentación del proyecto

