import { findProductById, listProducts } from "../services/productService.js";

export async function getProducts(req, res) {
  const { category, search, limit } = req.query;

  const products = await listProducts({
    category,
    search,
    limit: limit ? Number.parseInt(limit, 10) : undefined,
  });

  res.json(products);
}

export async function getProductById(req, res) {
  const product = await findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  return res.json(product);
}
