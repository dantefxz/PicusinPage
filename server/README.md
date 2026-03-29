# Backend Node (Express)

API base para el front de `client`.

## Arquitectura

El backend esta organizado por capas:

- `src/entities`: entidades de dominio
- `src/exceptions`: excepciones de dominio y aplicacion
- `src/repositories`: acceso a PostgreSQL
- `src/services`: reglas de negocio
- `src/controllers`: capa HTTP
- `src/middlewares`: manejo de errores y async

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

### Seed de productos

```bash
npm run db:seed
```

Desde esta version, los servicios de productos, carrito y wishlist leen/escriben en PostgreSQL.
