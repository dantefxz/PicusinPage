import { query } from "../db/pool.js";
import { DatabaseError } from "../exceptions/DatabaseError.js";

export class CartRepository {
  async findDetailedItems() {
    try {
      const result = await query(
        `
          SELECT
            ci.product_id,
            ci.quantity,
            p.id,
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
    } catch (_error) {
      throw new DatabaseError("No se pudo consultar el carrito");
    }
  }

  async upsertItem(productId, quantity) {
    try {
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
    } catch (_error) {
      throw new DatabaseError("No se pudo guardar el item del carrito");
    }
  }

  async setItemQuantity(productId, quantity) {
    try {
      await query(
        `
          UPDATE cart_items
          SET quantity = $2, updated_at = NOW()
          WHERE product_id = $1
        `,
        [productId, quantity]
      );
    } catch (_error) {
      throw new DatabaseError("No se pudo actualizar el item del carrito");
    }
  }

  async removeItem(productId) {
    try {
      await query("DELETE FROM cart_items WHERE product_id = $1", [productId]);
    } catch (_error) {
      throw new DatabaseError("No se pudo eliminar el item del carrito");
    }
  }

  async clear() {
    try {
      await query("DELETE FROM cart_items");
    } catch (_error) {
      throw new DatabaseError("No se pudo vaciar el carrito");
    }
  }
}
