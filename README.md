# E-commerce React con Estado Global

Proyecto de e-commerce construido con React y Context API para gestionar el estado global de usuario y carrito de compras.

## Caracteristicas

- Context API para manejo de estado global
- Dos contextos principales: Usuario y Carrito
- Componentes reutilizables
- Interfaz responsiva
- Sistema de autenticacion basico
- Carrito de compras funcional

## Componentes

### Contextos
- **UserContext**: Maneja la autenticacion y datos del usuario
- **CartContext**: Maneja el carrito de compras y su estado

### Componentes
- **Navbar**: Barra de navegacion con opciones de usuario y carrito
- **Home**: Pagina principal con productos y vistas
- **ProductList**: Lista de productos con grid responsivo
- **ProductCard**: Tarjeta individual de producto
- **Cart**: Vista detallada del carrito de compras

## Instalacion

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir `http://localhost:3000` en el navegador

## Scripts

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye para produccion
- `npm run preview` - Vista previa de la construccion

## Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProductList.jsx
│   ├── ProductCard.jsx
│   └── Cart.jsx
├── context/
│   ├── UserContext.jsx
│   └── CartContext.jsx
├── pages/
│   └── Home.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Funcionalidades Implementadas

- Inicio y cierre de sesion
- Agregar productos al carrito
- Eliminar productos del carrito
- Actualizar cantidades
- Calcular total del carrito
- Interfaz responsiva para dispositivos moviles

## Tecnologias Utilizadas

- React 18
- Vite
- Context API
- CSS3
