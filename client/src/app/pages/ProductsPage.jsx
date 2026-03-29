import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Star, Filter } from "lucide-react";
import { useCart } from "../context/CartContext";
import { fetchProducts } from "../services/productsApi";

export function ProductsPage() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const categories = [
    { id: "all", label: "Todos" },
    { id: "manga", label: "Manga" },
    { id: "figure", label: "Figuras" },
    { id: "poster", label: "Posters" },
    { id: "accessory", label: "Accesorios" },
  ];

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setIsLoading(true);
      setHasError(false);

      try {
        const result = await fetchProducts({ category: selectedCategory });
        if (isMounted) {
          setProducts(result);
        }
      } catch (_error) {
        if (isMounted) {
          setHasError(true);
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]);

  return (
    <div className="min-h-screen">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-center text-white text-5xl mb-4">
            Nuestra Colección
          </h1>
          <p className="text-center text-white/90 text-lg">
            Explora nuestra amplia selección de productos
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Filter className="w-5 h-5 text-[#AD8CFF]" />
            <h2 className="text-gray-900 dark:text-white">Filtrar por categoría</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white shadow-lg"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 hover:border-[#AD8CFF]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Cargando productos...
            </p>
          </div>
        )}

        {hasError && (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">
              No se pudieron cargar los productos. Intenta nuevamente.
            </p>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !hasError && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border-2 border-gray-100 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] opacity-0 group-hover:opacity-5 transition-opacity" />
              <div className="relative">
                <Link to={`/products/${product.id}`} className="block">
                  <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-[#FFD700] text-[#FFD700]"
                      />
                    ))}
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                      ({product.rating}.0)
                    </span>
                  </div>
                  <Link to={`/products/${product.id}`}>
                    <h3 className="text-sm mb-2 text-gray-900 dark:text-white line-clamp-2 hover:text-[#AD8CFF] transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    Stock: {product.stock} unidades
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-4 py-2 rounded-full text-sm hover:shadow-lg transition-shadow"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {!isLoading && !hasError && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No se encontraron productos en esta categoría.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}