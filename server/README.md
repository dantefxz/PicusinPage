# Backend Node (Express)

API base para el front de `client`.

## Requisitos

- Node.js 20+

## Instalacion

```bash
cd server
npm install
```

## Configuracion

Crea un archivo `.env` con base en `.env.example`:

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
DATABASE_URL=postgres://postgres:postgres@localhost:5432/animeshop
```

## Ejecutar

```bash
npm run dev
```

Servidor: `http://localhost:4000`

## Endpoints

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/cart`
- `POST /api/cart/items`
- `PATCH /api/cart/items/:productId`
- `DELETE /api/cart/items/:productId`
- `DELETE /api/cart`
- `GET /api/wishlist`
- `POST /api/wishlist/items`
- `DELETE /api/wishlist/items/:productId`
- `DELETE /api/wishlist`

### Filtros para productos

`GET /api/products?category=manga&search=jojo&limit=5`

- `category`: filtra por categoria
- `search`: busca por nombre y descripcion
- `limit`: limita cantidad de resultados

### Body examples

Agregar item al carrito:

```json
{
	"productId": "1",
	"quantity": 2
}
```

Actualizar cantidad del carrito:

```json
{
	"quantity": 3
}
```

Agregar item a wishlist:

```json
{
	"productId": "2"
}
```

## Nota para migracion a PostgreSQL

Carrito y wishlist estan en memoria por ahora. Cuando migres a DB, el contrato HTTP de los endpoints puede mantenerse igual y solo cambias la capa de servicios.

## Entidades y tablas

En Node no es obligatorio tener entities como en ORM, pero es buena practica definir:

- esquema SQL de tablas
- mapeos de filas de DB a respuesta de API

Este proyecto ya tiene ambos:

- migracion inicial: `db/migrations/001_init.sql`
- contratos de entidades y mapeadores: `src/entity/models.js`

### Tablas definidas

- `products`
- `cart_items`
- `wishlist_items`

### Ejecutar migracion (ejemplo con psql)

```bash
psql -h localhost -U postgres -d animeshop -f db/migrations/001_init.sql
```

### Seed de productos

```bash
npm run db:seed
```

Desde esta version, los servicios de productos, carrito y wishlist leen/escriben en PostgreSQL.
