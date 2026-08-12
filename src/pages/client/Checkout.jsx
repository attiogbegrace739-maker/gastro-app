import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaMoneyBillWave, FaMobileAlt, FaCreditCard, FaCheckCircle } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { createOrder } from '../../services/orderService';
import { createCheckoutSession } from '../../services/paymentService';

function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const deliveryFee = 1000;
  const finalTotal = totalPrice + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!address) newErrors.address = "L'adresse de livraison est requise";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      const token = localStorage.getItem('token');

      try {
        if (paymentMethod === 'card') {
          const restaurantId = items[0]?.restaurantId;

          const data = await createCheckoutSession(
            items.map((item) => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity })),
            deliveryFee,
            restaurantId,
            address,
            token
          );
          window.location.href = data.url;
          return;
        }

        const restaurantId = items[0]?.restaurantId;
        await createOrder({
          restaurant_id: restaurantId,
          address,
          payment_method: paymentMethod,
          total: finalTotal,
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        }, token);

        setOrderPlaced(true);
        clearCart();
      } catch (error) {
        setErrors({
          general: error.response?.data?.error || 'Erreur lors de la commande',
        });
      } finally {
        setLoading(false);
      }
    }
  };

  if (items.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Commande confirmée !</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Votre commande a été enregistrée et sera livrée à l'adresse indiquée.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            to="/orders"
            className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-orange-600 transition inline-block"
          >
            Voir mes commandes
          </Link>
          <Link
            to="/dashboard"
            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-block"
          >
            Tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Finaliser la commande</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {errors.general && (
            <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-sm">
              {errors.general}
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
            <h2 className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">
              <FaMapMarkerAlt /> Adresse de livraison
            </h2>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ex: Quartier Bè, Lomé, Togo"
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
            <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Méthode de paiement</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3 border border-gray-200 dark:border-gray-600 rounded-sm p-3 cursor-pointer hover:border-orange-400 transition">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />
                <FaMoneyBillWave className="text-gray-600 dark:text-gray-300" />
                <span className="text-gray-700 dark:text-gray-200">Paiement à la livraison</span>
              </label>

              <label className="flex items-center gap-3 border border-gray-200 dark:border-gray-600 rounded-sm p-3 cursor-pointer hover:border-orange-400 transition">
                <input
                  type="radio"
                  name="payment"
                  value="mobile"
                  checked={paymentMethod === 'mobile'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />
                <FaMobileAlt className="text-gray-600 dark:text-gray-300" />
                <span className="text-gray-700 dark:text-gray-200">Mobile Money</span>
              </label>

              <label className="flex items-center gap-3 border border-gray-200 dark:border-gray-600 rounded-sm p-3 cursor-pointer hover:border-orange-400 transition">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />
                <FaCreditCard className="text-gray-600 dark:text-gray-300" />
                <span className="text-gray-700 dark:text-gray-200">Carte bancaire (paiement sécurisé Stripe)</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 h-fit border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Récapitulatif</h2>

          <div className="space-y-2 mb-4 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-600 dark:text-gray-300">
                <span>{item.quantity}x {item.name}</span>
                <span>{item.price * item.quantity} FCFA</span>
              </div>
            ))}
          </div>

          <div className="border-t border-orange-100 dark:border-gray-700 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Sous-total</span>
              <span>{totalPrice} FCFA</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Livraison</span>
              <span>{deliveryFee} FCFA</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-800 dark:text-gray-100 text-lg pt-2">
              <span>Total</span>
              <span>{finalTotal} FCFA</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition mt-6 disabled:opacity-50"
          >
            {loading ? 'Envoi...' : paymentMethod === 'card' ? 'Payer par carte' : 'Confirmer la commande'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Checkout;