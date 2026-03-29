import { Outlet, Link, useLocation } from "react-router";
import { ShoppingCart, Home, Package, Moon, Sun } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export function Layout() {
  const { getTotalItems } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const totalItems = getTotalItems();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* Header with gradient */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] rounded-lg blur-sm opacity-75" />
                <div className="relative bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-4 py-2 rounded-lg">
                  <span className="font-bold text-xl">AnimeShop</span>
                </div>
              </div>
            </Link>

            <nav className="flex items-center gap-6">
              <Link
                to="/"
                className={`flex items-center gap-2 transition-colors ${
                  isActive("/")
                    ? "text-[#AD8CFF]"
                    : "text-gray-600 dark:text-gray-300 hover:text-[#AD8CFF]"
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Inicio</span>
              </Link>
              <Link
                to="/products"
                className={`flex items-center gap-2 transition-colors ${
                  isActive("/products")
                    ? "text-[#AD8CFF]"
                    : "text-gray-600 dark:text-gray-300 hover:text-[#AD8CFF]"
                }`}
              >
                <Package className="w-5 h-5" />
                <span>Productos</span>
              </Link>
              <Link
                to="/cart"
                className={`relative flex items-center gap-2 transition-colors ${
                  isActive("/cart")
                    ? "text-[#AD8CFF]"
                    : "text-gray-600 dark:text-gray-300 hover:text-[#AD8CFF]"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Carrito</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#FF6AD5] to-[#C774E8] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-[#94D0FF] hover:to-[#FF6AD5] hover:text-white transition-all"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main>
        <Outlet />
      </main>

      {/* Footer with gradient */}
      <footer className="mt-20 bg-gradient-to-r from-[#94D0FF] via-[#8795E8] via-[#AD8CFF] via-[#C774E8] to-[#FF6AD5] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="mb-4">Sobre Nosotros</h3>
              <p className="text-white/90">
                Tu tienda de confianza para manga, figuras y todo lo relacionado con el anime.
              </p>
            </div>
            <div>
              <h3 className="mb-4">Contacto</h3>
              <p className="text-white/90">Email: info@animeshop.com</p>
              <p className="text-white/90">Tel: +1 234 567 890</p>
            </div>
            <div>
              <h3 className="mb-4">Síguenos</h3>
              <p className="text-white/90">Instagram • Twitter • Facebook</p>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/80">
            <p>© 2026 AnimeShop. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}