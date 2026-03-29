import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Star, TrendingUp, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { fetchProducts } from "../services/productsApi";

export function HomePage() {
  const { addToCart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadFeaturedProducts() {
      try {
        const result = await fetchProducts({ limit: 3 });
        if (isMounted) {
          setFeaturedProducts(result);
        }
      } catch (_error) {
        if (isMounted) {
          setFeaturedProducts([]);
        }
      }
    }

    loadFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      {/* Hero Section with gradient */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] opacity-10 dark:opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] bg-clip-text text-transparent">
              Bienvenido a AnimeShop
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Descubre la mejor colección de manga, figuras y artículos de anime. Todo lo que un verdadero otaku necesita.
            </p>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-8 py-4 rounded-full hover:shadow-xl transition-shadow"
            >
              Explorar Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center mb-12 bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
          Categorías Populares
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: "Manga", icon: "📚", color: "from-[#94D0FF] to-[#8795E8]" },
            { name: "Figuras", icon: "🎎", color: "from-[#8795E8] to-[#AD8CFF]" },
            { name: "Posters", icon: "🖼️", color: "from-[#AD8CFF] to-[#C774E8]" },
            { name: "Accesorios", icon: "✨", color: "from-[#C774E8] to-[#FF6AD5]" },
          ].map((category) => (
            <Link
              key={category.name}
              to="/products"
              className="group relative overflow-hidden rounded-2xl p-8 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:border-transparent transition-all hover:shadow-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="relative text-center">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-gray-900 dark:text-white">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-center gap-2 mb-12">
          <Sparkles className="w-6 h-6 text-[#AD8CFF]" />
          <h2 className="text-center bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
            Productos Destacados
          </h2>
          <Sparkles className="w-6 h-6 text-[#FF6AD5]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border-2 border-gray-100 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] opacity-0 group-hover:opacity-5 transition-opacity" />
              <div className="relative">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                    ))}
                  </div>
                  <h3 className="mb-2 text-gray-900 dark:text-white">{product.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-6 py-2 rounded-full hover:shadow-lg transition-shadow"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[#AD8CFF] hover:text-[#FF6AD5] transition-colors"
          >
            Ver todos los productos
            <TrendingUp className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "🚚",
              title: "Envío Gratis",
              description: "En compras mayores a $100",
              gradient: "from-[#94D0FF] to-[#8795E8]"
            },
            {
              icon: "🔒",
              title: "Pago Seguro",
              description: "Transacciones protegidas",
              gradient: "from-[#AD8CFF] to-[#C774E8]"
            },
            {
              icon: "⭐",
              title: "Productos Originales",
              description: "100% auténticos",
              gradient: "from-[#C774E8] to-[#FF6AD5]"
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="relative group p-8 bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-transparent transition-all hover:shadow-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl`} />
              <div className="relative text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="mb-2 text-gray-900 dark:text-white">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}