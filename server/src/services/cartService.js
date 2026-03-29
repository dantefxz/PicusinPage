import { query } from "../db/pool.js";
import { mapCartJoinRowToApi } from "../entity/models.js";
import { SERVICE_ERRORS } from "./serviceErrors.js";
import { findProductById } from "./productService.js";

async function getCartJoinRows() {
  const result = await query(
    `
      SELECT
        ci.product_id,
        ci.quantity,
        p.name,
        p.category,
        p.price,
        p.image,
        p.description,
        p.stock,
        p.rating
      FROM cart_items ci
      INNER JOIN products p ON p.id = ci.product_id
      ORDER BY ci.id ASC
    `
  );

  return result.rows;
}

export async function getCart() {
  const rows = await getCartJoinRows();
  const items = rows.map(mapCartJoinRowToApi);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = Number(
    items.reduce((total, item) => total + item.lineTotal, 0).toFixed(2)
  );

  return {
    items,
    totalItems,
    totalPrice,
  };
}

export async function addCartItem(productId, quantity = 1) {
  const product = await findProductById(productId);
  if (!product) {
    return { error: SERVICE_ERRORS.PRODUCT_NOT_FOUND };
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    return { error: SERVICE_ERRORS.INVALID_QUANTITY };
  }

  await query(
    `
      INSERT INTO cart_items (product_id, quantity)
      VALUES ($1, $2)
      ON CONFLICT (product_id)
      DO UPDATE SET
        quantity = cart_items.quantity + EXCLUDED.quantity,
        updated_at = NOW()
    `,
    [productId, quantity]
  );

  return { cart: await getCart() };
}

export async function updateCartItem(productId, quantity) {
  const product = await findProductById(productId);
  if (!product) {
    return { error: SERVICE_ERRORS.PRODUCT_NOT_FOUND };
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    return { error: SERVICE_ERRORS.INVALID_QUANTITY };
  }

  if (quantity === 0) {
    await query("DELETE FROM cart_items WHERE product_id = $1", [productId]);
    return { cart: await getCart() };
  }

  await query(
    `
      UPDATE cart_items
      SET quantity = $2, updated_at = NOW()
      WHERE product_id = $1
    `,
    [productId, quantity]
  );

  return { cart: await getCart() };
}

export async function removeCartItem(productId) {
  await query("DELETE FROM cart_items WHERE product_id = $1", [productId]);
  return getCart();
}

export async function clearCart() {
  await query("DELETE FROM cart_items");
  return getCart();
}
