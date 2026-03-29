import { mapProductRowToApi } from "../entity/models.js";
import { query } from "../db/pool.js";

export async function listProducts({ category, search, limit } = {}) {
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
  return result.rows.map(mapProductRowToApi);
}

export async function findProductById(id) {
  const result = await query(
    `
      SELECT id, name, category, price, image, description, stock, rating
      FROM products
      WHERE id = $1
      LIMIT 1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return mapProductRowToApi(result.rows[0]);
}
