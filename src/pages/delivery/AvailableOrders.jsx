import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaBoxOpen } from 'react-icons/fa';
import { getAvailableOrders, assignDelivery } from '../../services/orderService';

function AvailableOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  const fetchOrders = async () => {
    try {
      const data = await getAvailableOrders(token);
      setOrders(data);
    } catch (err) {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleTake = async (orderId) => {
    try {
      await assignDelivery(orderId, token);
      fetchOrders();
    } catch (err) {
      fetchOrders();
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/livreur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Commandes disponibles</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <FaBoxOpen className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Aucune commande disponible pour l'instant.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
              <div className="space-y-1 mb-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                    <span>{item.quantity}x {item.name}</span>
                    <span>{item.price * item.quantity} FCFA</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4">
                <FaMapMarkerAlt />
                {order.address}
              </div>

              <div className="flex items-center justify-between border-t border-orange-100 dark:border-gray-700 pt-3">
                <span className="font-semibold text-gray-800 dark:text-gray-100 text-lg">{order.total} FCFA</span>
                <button
                  onClick={() => handleTake(order.id)}
                  className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-4 py-2.5 hover:bg-orange-600 transition"
                >
                  Prendre la livraison
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AvailableOrders;