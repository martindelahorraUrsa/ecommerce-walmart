# Walmart Catálogo

Proyecto fullstack con una API REST en Node.js/Express y un dashboard en React + Vite para explorar el catálogo de productos.

---

## Estructura del proyecto

```
Walmart/
├── api/          # Backend Express (puerto 3000)
├── dashboard/    # Frontend React + Vite (puerto 5173)
└── README.MD
```

---

## Requisitos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

---

## Levantar el proyecto

Necesitás **dos terminales abiertas** corriendo en paralelo.

### 1. API

```bash
cd api
npm install
npm run dev
```

Servidor disponible en: `http://localhost:3000`

### 2. Dashboard

```bash
cd dashboard
npm install
npm run dev
```

Dashboard disponible en: `http://localhost:5173`

> El dashboard usa un proxy de Vite para redirigir `/api/*` al puerto 3000, por lo que ambos servicios deben estar corriendo al mismo tiempo.

---

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Lista de productos con filtros y paginación |
| GET | `/api/products/:id` | Detalle de un producto por ID |

### Query params disponibles en `GET /api/products`

| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | `1` | Número de página |
| `limit` | number | `12` | Resultados por página (máx. 100) |
| `search` | string | — | Busca en nombre y descripción |
| `category` | string | — | Filtra por categoría exacta |
| `brand` | string | — | Filtra por marca exacta |
| `minPrice` | number | — | Precio mínimo |
| `maxPrice` | number | — | Precio máximo |
| `sortBy` | string | `name` | Campo de orden: `name`, `price`, `brand`, `category` |
| `sortOrder` | string | `asc` | Dirección: `asc` o `desc` |

---

## Funcionalidades del Dashboard

- Búsqueda en tiempo real con debounce (nombre y descripción)
- Filtros por categoría, marca y rango de precio
- Ordenamiento configurable
- Paginación con navegación por páginas
- Badges de descuento y alertas de stock bajo
