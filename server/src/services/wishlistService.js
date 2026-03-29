import { query } from "../db/pool.js";
import { mapProductRowToApi } from "../entity/models.js";
import { SERVICE_ERRORS } from "./serviceErrors.js";
import { findProductById } from "./productService.js";

async function getWishlistRows() {
  const result = await query(
    `
      SELECT
        p.id,
        p.name,
        p.category,
        p.price,
        p.image,
        p.description,
        p.stock,
        p.rating
      FROM wishlist_items wi
      INNER JOIN products p ON p.id = wi.product_id
      ORDER BY wi.id ASC
    `
  );

  return result.rows;
}

export async function getWishlist() {
  const items = (await getWishlistRows()).map(mapProductRowToApi);

  return {
    items,
    totalItems: items.length,
  };
}

export async function addWishlistItem(productId) {
  const product = await findProductById(productId);
  if (!product) {
    return { error: SERVICE_ERRORS.PRODUCT_NOT_FOUND };
  }

  await query(
    `
      INSERT INTO wishlist_items (product_id)
      VALUES ($1)
      ON CONFLICT (product_id) DO NOTHING
    `,
    [productId]
  );

  return { wishlist: await getWishlist() };
}

export async function removeWishlistItem(productId) {
  await query("DELETE FROM wishlist_items WHERE product_id = $1", [productId]);
  return getWishlist();
}

export async function clearWishlist() {
  await query("DELETE FROM wishlist_items");
  return getWishlist();
}
