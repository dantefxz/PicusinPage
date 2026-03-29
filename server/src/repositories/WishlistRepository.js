import { query } from "../db/pool.js";
import { DatabaseError } from "../exceptions/DatabaseError.js";

export class WishlistRepository {
  async findDetailedItems() {
    try {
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
    } catch (_error) {
      throw new DatabaseError("No se pudo consultar la wishlist");
    }
  }

  async addItem(productId) {
    try {
      await query(
        `
          INSERT INTO wishlist_items (product_id)
          VALUES ($1)
          ON CONFLICT (product_id) DO NOTHING
        `,
        [productId]
      );
    } catch (_error) {
      throw new DatabaseError("No se pudo agregar el item a la wishlist");
    }
  }

  async removeItem(productId) {
    try {
      await query("DELETE FROM wishlist_items WHERE product_id = $1", [productId]);
    } catch (_error) {
      throw new DatabaseError("No se pudo eliminar el item de la wishlist");
    }
  }

  async clear() {
    try {
      await query("DELETE FROM wishlist_items");
    } catch (_error) {
      throw new DatabaseError("No se pudo vaciar la wishlist");
    }
  }
}
