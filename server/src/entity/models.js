export const TABLES = {
  PRODUCTS: "products",
  CART_ITEMS: "cart_items",
  WISHLIST_ITEMS: "wishlist_items",
};

export const PRODUCT_COLUMNS = [
  "id",
  "name",
  "category",
  "price",
  "image",
  "description",
  "stock",
  "rating",
  "created_at",
  "updated_at",
];

export const CART_ITEM_COLUMNS = [
  "id",
  "product_id",
  "quantity",
  "created_at",
  "updated_at",
];

export const WISHLIST_ITEM_COLUMNS = [
  "id",
  "product_id",
  "created_at",
];

export function mapCartJoinRowToApi(row) {
  return {
    id: row.product_id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    image: row.image,
    description: row.description,
    stock: row.stock,
    rating: row.rating,
    quantity: row.quantity,
    lineTotal: Number((Number(row.price) * row.quantity).toFixed(2)),
  };
}

export function mapProductRowToApi(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    image: row.image,
    description: row.description,
    stock: row.stock,
    rating: row.rating,
  };
}
