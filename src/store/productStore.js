import { randomUUID } from 'node:crypto';

const products = new Map();

/**
 * Normalizes a product payload into the 10-property product record.
 * @param {object} data - Validated product fields.
 * @param {string} [id] - Existing ID for updates, or omitted to generate a new UUID.
 * @returns {object} Normalized product object with 10 properties.
 */
function buildProductRecord(data, id = randomUUID()) {
  const stock = data.stock ?? 0;
  return {
    id,
    name: data.name,
    description: data.description ?? '',
    price: data.price,
    category: data.category,
    brand: data.brand ?? '',
    sku: data.sku ?? '',
    stock,
    inStock: data.inStock ?? stock > 0,
    rating: data.rating ?? 0,
  };
}

/**
 * Creates and stores a new product in memory.
 * @param {object} data - Validated product creation payload.
 * @returns {object} The created product.
 */
export function createProduct(data) {
  const product = buildProductRecord(data);
  products.set(product.id, product);
  return product;
}

/**
 * Returns all products currently stored in memory.
 * @returns {object[]} Array of all products.
 */
export function getAllProducts() {
  return Array.from(products.values());
}

/**
 * Finds a product by its ID.
 * @param {string} id - Product ID.
 * @returns {object | null} The matching product or null if not found.
 */
export function getProductById(id) {
  return products.get(id) ?? null;
}

/**
 * Updates an existing product by ID with the provided fields.
 * @param {string} id - Product ID.
 * @param {object} updates - Validated fields to update.
 * @returns {object | null} The updated product or null if not found.
 */
export function updateProduct(id, updates) {
  const existing = products.get(id);
  if (!existing) {
    return null;
  }

  const merged = {
    ...existing,
    ...updates,
  };

  // Keep inStock synchronized with stock unless inStock was explicitly provided.
  if (updates.stock !== undefined && updates.inStock === undefined) {
    merged.inStock = updates.stock > 0;
  }

  const updated = buildProductRecord(merged, id);
  products.set(id, updated);
  return updated;
}

/**
 * Deletes a product by ID.
 * @param {string} id - Product ID.
 * @returns {boolean} True if deleted, false if not found.
 */
export function deleteProduct(id) {
  return products.delete(id);
}

/**
 * Clears all products from in-memory storage (useful for tests).
 */
export function clearProducts() {
  products.clear();
}
