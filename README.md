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
- [Tailwind CSS](https://tailwindcss.com/): estilos con clases utilitarias
- [React Icons](https://react-icons.github.io/react-icons/): íconos del carrito y del menú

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

## Componentes

- **Header** (`components/layout/Header.jsx`): encabezado del sitio, contiene el `Navbar`.
- **Navbar** (`components/layout/Navbar.jsx`): nombre de la pizzería, categorías de productos (Pizzas, Empanadas, Combos, Bebidas) y el `CartWidget`. En celular, las categorías se muestran en un menú desplegable que se abre y cierra con un botón (`useState`).
- **CartWidget** (`components/layout/CartWidget.jsx`): ícono del carrito con un número que indica la cantidad de productos. Recibe la cantidad por la prop `cantidad`.
- **ItemListContainer** (`components/products/ItemListContainer.jsx`): contenedor principal. Por ahora muestra el mensaje de bienvenida que recibe por la prop `greeting`.

## Autor

**Frederick Hernandez**