import dotenv from "dotenv";
import { productsSeed } from "../entities/productsSeed.js";
import { closePool, query } from "./pool.js";

dotenv.config();

async function seedProducts() {
  const statement = `
    INSERT INTO products (id, name, category, price, image, description, stock, rating)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    ON CONFLICT (id)
    DO UPDATE SET
      name = EXCLUDED.name,
      category = EXCLUDED.category,
      price = EXCLUDED.price,
      image = EXCLUDED.image,
      description = EXCLUDED.description,
      stock = EXCLUDED.stock,
      rating = EXCLUDED.rating,
      updated_at = NOW();
  `;

  for (const product of productsSeed) {
    await query(statement, [
      product.id,
      product.name,
      product.category,
      product.price,
      product.image,
      product.description,
      product.stock,
      product.rating,
    ]);
  }

  console.log(`Seeded ${productsSeed.length} products`);
}

seedProducts()
  .catch((error) => {
    console.error("Error seeding products", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closePool();
  });
