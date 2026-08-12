import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <FaShoppingCart className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Votre panier est vide</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Ajoutez des plats depuis un restaurant pour commencer.</p>
        <Link
          to="/restaurants"
          className="border border-orange-500 text-orange-600 dark:text-orange-400 text-xs tracking-[0.15em] uppercase px-6 py-3.5 hover:bg-orange-500 hover:text-white transition inline-block"
        >
          Voir les restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-6 sm:mb-8">Mon Panier</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 border border-orange-100 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-sm flex-shrink-0"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">{item.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{item.restaurantName}</p>
                <p className="text-orange-500 font-medium text-sm sm:text-base">
                  {item.price} FCFA
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 p-2 flex-shrink-0"
              >
                <FaTrash />
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 mt-3 pt-3 border-t border-orange-50 dark:border-gray-700">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 rounded-sm text-gray-700 dark:text-gray-200"
              >
                <FaMinus size={12} />
              </button>
              <span className="font-semibold w-6 text-center text-gray-800 dark:text-gray-100">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 rounded-sm text-gray-700 dark:text-gray-200"
              >
                <FaPlus size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
        <div className="flex items-center justify-between text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
          <span>Total</span>
          <span>{totalPrice} FCFA</span>
        </div>
        <Link
          to="/checkout"
          className="block text-center w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition"
        >
          Passer la commande
        </Link>
      </div>
    </div>
  );
}

export default Cart;