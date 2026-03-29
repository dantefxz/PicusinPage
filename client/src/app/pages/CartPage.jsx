import { Link } from "react-router";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } =
    useCart();

  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] rounded-full blur-xl opacity-30" />
            <ShoppingBag className="relative w-24 h-24 text-[#AD8CFF]" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-900 dark:text-white">
            Tu carrito está vacío
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            ¡Agrega productos increíbles a tu carrito!
          </p>
          <Link
            to="/products"
            className="inline-block bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white px-8 py-4 rounded-full hover:shadow-xl transition-shadow"
          >
            Explorar Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#94D0FF] via-[#AD8CFF] to-[#FF6AD5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-center text-white text-5xl mb-4">
            Tu Carrito
          </h1>
          <p className="text-center text-white/90 text-lg">
            {items.length} {items.length === 1 ? "producto" : "productos"} en tu carrito
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-[#AD8CFF] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Continuar comprando
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative group bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#94D0FF]/5 to-[#FF6AD5]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex gap-6">
                  <Link
                    to={`/products/${item.id}`}
                    className="flex-shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded-xl"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.id}`}
                      className="block hover:text-[#AD8CFF] transition-colors"
                    >
                      <h3 className="mb-2 text-gray-900 dark:text-white">{item.name}</h3>
                    </Link>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                        ${item.price}
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 rounded-full p-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-100 dark:border-gray-700 p-6 shadow-xl">
              <h2 className="mb-6 text-gray-900 dark:text-white">Resumen del Pedido</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Envío</span>
                  <span className="text-green-600 dark:text-green-400">Gratis</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] bg-clip-text text-transparent">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-[#94D0FF] to-[#FF6AD5] text-white py-4 rounded-full hover:shadow-2xl transition-shadow mb-3">
                Proceder al Pago
              </button>
              <button
                onClick={clearCart}
                className="w-full text-gray-600 dark:text-gray-400 hover:text-red-500 py-2 transition-colors"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}