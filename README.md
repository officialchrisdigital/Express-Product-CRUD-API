# Product CRUD API

A RESTful Product CRUD API built with Express.js and in-memory storage.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server (listens on `http://localhost:3000` by default, or `process.env.PORT`):
   ```bash
   npm start
   ```

3. Run automated tests:
   ```bash
   npm test
   ```

## Product Schema (10 Properties)

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | `string` | Auto-generated | Unique UUID |
| `name` | `string` | Yes | Product name |
| `description` | `string` | No | Product description (default `""`) |
| `price` | `number` | Yes | Non-negative price |
| `category` | `string` | Yes | Product category |
| `brand` | `string` | No | Brand name (default `""`) |
| `sku` | `string` | No | Stock Keeping Unit (default `""`) |
| `stock` | `number` | No | Non-negative integer quantity (default `0`) |
| `inStock` | `boolean` | No | Availability flag (default `stock > 0`) |
| `rating` | `number` | No | Rating between `0` and `5` (default `0`) |

## API Endpoints

Base path: `/api/products`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/products` | Create a new product |
| `GET` | `/api/products` | Get all products |
| `GET` | `/api/products/:id` | Get a product by ID |
| `PUT` | `/api/products/:id` | Update a product by ID |
| `DELETE` | `/api/products/:id` | Delete a product by ID |

## Example Request (`POST /api/products`)

```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "price": 29.99,
  "category": "Electronics",
  "brand": "LogiTech",
  "sku": "WM-100",
  "stock": 15,
  "inStock": true,
  "rating": 4.5
}
```
