async function request(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export function fetchProducts({ category, search, limit } = {}) {
  const params = new URLSearchParams();

  if (category && category !== "all") {
    params.set("category", category);
  }

  if (search) {
    params.set("search", search);
  }

  if (limit) {
    params.set("limit", String(limit));
  }

  const query = params.toString();
  const path = query ? `/api/products?${query}` : "/api/products";

  return request(path);
}

export function fetchProductById(id) {
  return request(`/api/products/${id}`);
}
