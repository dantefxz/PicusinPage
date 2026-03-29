import { query } from "../db/pool.js";
import { DatabaseError } from "../exceptions/DatabaseError.js";

export class ProductRepository {
  async findAll({ category, search, limit } = {}) {
    try {
      const filters = [];
      const values = [];

      if (category) {
        values.push(category.toLowerCase());
        filters.push(`category = $${values.length}`);
      }

      if (search) {
        values.push(`%${search.toLowerCase()}%`);
        filters.push(
          `(LOWER(name) LIKE $${values.length} OR LOWER(description) LIKE $${values.length})`
        );
      }

      let statement = `
        SELECT id, name, category, price, image, description, stock, rating
        FROM products
      `;

      if (filters.length > 0) {
        statement += ` WHERE ${filters.join(" AND ")}`;
      }

      statement += " ORDER BY id::int ASC";

      if (Number.isInteger(limit) && limit > 0) {
        values.push(limit);
        statement += ` LIMIT $${values.length}`;
      }

      const result = await query(statement, values);
      return result.rows;
    } catch (_error) {
      throw new DatabaseError("No se pudieron listar los productos");
    }
  }

  async findById(id) {
    try {
      const result = await query(
        `
          SELECT id, name, category, price, image, description, stock, rating
          FROM products
          WHERE id = $1
          LIMIT 1
        `,
        [id]
      );

      return result.rows[0] ?? null;
    } catch (_error) {
      throw new DatabaseError("No se pudo consultar el producto");
    }
  }
}
