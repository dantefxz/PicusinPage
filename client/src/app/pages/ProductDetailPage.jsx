import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { Star, ShoppingCart, Package, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { fetchProductById, fetchProducts } from "../services/productsApi";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      setIsLoading(true);
      try {
        const currentProduct = await fetchProductById(id);

        if (!isMounted) {
          return;
        }

        setProduct(currentProduct);

        const related = await fetchProducts({
          category: currentProduct.category,
          limit: 8,
        });

        if (isMounted) {
          setRelatedProducts(
            related.filter((item) => item.id !== currentProduct.id).slice(0, 4)
          );
        }
      } catch (_error) {
        if (isMounted) {
          setProduct(null);
          setRelatedProducts([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Producto no encontrado</h2>
          <Link
            to="/products"
            className="text-[#AD8CFF] hover:text-[#FF6AD5]"
          >
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 dark:bg-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-[#AD8CFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a productos
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative rounded-3xl overflow-hidden border-4 border-gray-100 dark:border-gray-700 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] opacity-10" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-4">
              <span className="inline-block px-4 py-1 rounded-full text-sm bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white">
                {product.category === "manga" && "Manga"}
                {product.category === "figure" && "Figura"}
                {product.category === "poster" && "Poster"}
                {product.category === "accessory" && "Accesorio"}
              </span>
            </div>

            <h1 className="text-4xl mb-4 bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(product.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#FFD700] text-[#FFD700]"
                  />
                ))}
              </div>
              <span className="text-gray-600 dark:text-gray-400">({product.rating}.0)</span>
            </div>

            <div className="mb-8">
              <span className="text-5xl bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                ${product.price}
              </span>
            </div>

            <div className="bg-gradient-to-r from-[#94D0FF]/10 via-[#AD8CFF]/10 to-[#FF6AD5]/10 rounded-2xl p-6 mb-8">
              <h3 className="mb-3 text-gray-900 dark:text-white">Descripción</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex items-center gap-2 mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-100 dark:border-gray-700">
              <Package className="w-5 h-5 text-[#AD8CFF]" />
              <span className="text-gray-700 dark:text-gray-300">
                Stock disponible: <strong>{product.stock}</strong> unidades
              </span>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-8 py-4 rounded-full hover:shadow-2xl transition-shadow"
              >
                <ShoppingCart className="w-5 h-5" />
                Agregar al Carrito
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-12 space-y-4">
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h4 className="text-gray-900 dark:text-white mb-2">Características</h4>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>• Producto original y auténtico</li>
                  <li>• Envío rápido y seguro</li>
                  <li>• Garantía de calidad</li>
                  <li>• Devolución gratuita dentro de 30 días</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-center mb-12 bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
            También te puede interesar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.id}`}
                  className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border-2 border-gray-100 dark:border-gray-700 hover:border-transparent hover:shadow-xl transition-all"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100 dark:bg-gray-900">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm mb-2 text-gray-900 dark:text-white line-clamp-2">
                      {relatedProduct.name}
                    </h3>
                    <span className="text-lg bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                      ${relatedProduct.price}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}