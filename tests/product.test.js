import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, it } from 'node:test';
import app from '../src/app.js';
import { clearProducts } from '../src/store/productStore.js';

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}/api/products`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

beforeEach(() => {
  clearProducts();
});

const sampleProduct = {
  name: 'Wireless Mechanical Keyboard',
  description: 'Compact 75% mechanical keyboard with hot-swappable switches',
  price: 129.99,
  category: 'Electronics',
  brand: 'KeyCraft',
  sku: 'KC-75-WL',
  stock: 25,
  inStock: true,
  rating: 4.7,
};

describe('Product CRUD API', () => {
  it('POST /api/products creates a product with up to 10 properties', async () => {
    const res = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleProduct),
    });

    assert.equal(res.status, 201);
    const created = await res.json();

    assert.equal(Object.keys(created).length, 10);
    assert.ok(created.id);
    assert.equal(created.name, sampleProduct.name);
    assert.equal(created.description, sampleProduct.description);
    assert.equal(created.price, sampleProduct.price);
    assert.equal(created.category, sampleProduct.category);
    assert.equal(created.brand, sampleProduct.brand);
    assert.equal(created.sku, sampleProduct.sku);
    assert.equal(created.stock, sampleProduct.stock);
    assert.equal(created.inStock, sampleProduct.inStock);
    assert.equal(created.rating, sampleProduct.rating);
  });

  it('POST /api/products rejects invalid payloads with 400', async () => {
    const res = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', price: -5, unknownProp: 'x' }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.error, 'Validation failed');
    assert.ok(Array.isArray(body.details));
    assert.ok(body.details.length >= 3);
  });

  it('GET /api/products returns all stored products', async () => {
    await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleProduct),
    });

    await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'USB-C Hub', price: 39.5, category: 'Accessories' }),
    });

    const res = await fetch(baseUrl);
    assert.equal(res.status, 200);
    const items = await res.json();
    assert.equal(items.length, 2);
  });

  it('GET /api/products/:id returns a product by ID or 404 if missing', async () => {
    const createRes = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleProduct),
    });
    const created = await createRes.json();

    const getRes = await fetch(`${baseUrl}/${created.id}`);
    assert.equal(getRes.status, 200);
    const fetched = await getRes.json();
    assert.deepEqual(fetched, created);

    const missingRes = await fetch(`${baseUrl}/non-existent-id`);
    assert.equal(missingRes.status, 404);
  });

  it('PUT /api/products/:id updates a product and syncs inStock when stock changes', async () => {
    const createRes = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleProduct),
    });
    const created = await createRes.json();

    const updateRes = await fetch(`${baseUrl}/${created.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: 99.99, stock: 0 }),
    });

    assert.equal(updateRes.status, 200);
    const updated = await updateRes.json();
    assert.equal(updated.price, 99.99);
    assert.equal(updated.stock, 0);
    assert.equal(updated.inStock, false);
    assert.equal(updated.name, sampleProduct.name);

    const missingRes = await fetch(`${baseUrl}/non-existent-id`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: 10 }),
    });
    assert.equal(missingRes.status, 404);
  });

  it('DELETE /api/products/:id removes a product and returns 404 afterwards', async () => {
    const createRes = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleProduct),
    });
    const created = await createRes.json();

    const deleteRes = await fetch(`${baseUrl}/${created.id}`, { method: 'DELETE' });
    assert.equal(deleteRes.status, 200);

    const getRes = await fetch(`${baseUrl}/${created.id}`);
    assert.equal(getRes.status, 404);

    const secondDeleteRes = await fetch(`${baseUrl}/${created.id}`, { method: 'DELETE' });
    assert.equal(secondDeleteRes.status, 404);
  });
});
