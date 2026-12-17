# Pizzería La Rinconada

Aplicación web de **pedidos online** para la Pizzería La Rinconada. Permite recorrer el menú por categorías, ver el detalle de cada plato, armar el pedido en un carrito y confirmarlo de forma simple desde cualquier dispositivo.

Proyecto final del curso de React – Carrera Full Stack (Coderhouse).

## Funcionalidades

- Menú de productos organizado por categorías (pizzas, empanadas, bebidas, postres)
- Detalle de cada producto con foto, descripción y precio
- Carrito de compras para armar el pedido
- Confirmación del pedido con los datos del cliente

## Tecnologías

- [React](https://react.dev/): librería para construir la interfaz
- [Vite](https://vite.dev/): entorno de desarrollo y build
- JavaScript (ES6+)
- HTML5
- Git y GitHub: control de versiones

## Cómo ejecutarlo

### Requisitos

- [Node.js](https://nodejs.org/) 20.19 o superior
- npm (viene incluido con Node.js)

### Pasos

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/arqfkhz-create/pizzeria-la-rinconada.git
   ```
2. Entrar a la carpeta del proyecto:
   ```bash
   cd pizzeria-la-rinconada
   ```
3. Instalar las dependencias:
   ```bash
   npm install
   ```
4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abrir en el navegador: [http://localhost:5173](http://localhost:5173)

### Otros comandos

| Comando | Descripción |
|---|---|
| `npm run build` | Genera la versión de producción en la carpeta `dist` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## Flujo de trabajo con Git

- `main`: versión estable del proyecto
- `feature/*`: desarrollo de nuevas funcionalidades
- `docs/*`: cambios de documentación

Cada cambio se desarrolla en su propia rama y se integra a `main` con `git merge --no-ff`.

## Gestión del estado (contador y favorito)

El estado vive en el componente `Item.jsx`, así que cada tarjeta de producto tiene su propio contador y su propio favorito, independientes de las demás.

- **Cantidad:** `useState(0)`. `handleSumar` y `handleRestar` usan la forma funcional del setter (`prev => prev + 1`) para calcular el valor nuevo a partir del anterior. `handleRestar` no permite bajar de 0 (`prev > 0 ? prev - 1 : 0`).
- **Favorito:** `useState(false)`. `toggleFavorito` invierte el booleano con `prev => !prev`. El botón usa una clase condicional (`fav` / `fav fav-activo`) para cambiar de gris a rojo.
- **Inmutabilidad:** el estado nunca se modifica directamente (por ejemplo, `cantidad = cantidad + 1`). Siempre se actualiza con su setter, desde los eventos `onClick`.

## Autor

**Frederick Hernandez**