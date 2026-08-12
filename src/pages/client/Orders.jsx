import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaCalendarAlt, FaMapMarkerAlt, FaChevronRight } from 'react-icons/fa';
import { getMyOrders } from '../../services/orderService';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getMyOrders(token);
        setOrders(data);
      } catch (err) {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <FaBoxOpen className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Aucune commande pour l'instant</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Vos commandes passées apparaîtront ici.</p>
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
    <div className="max-w-3xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Mon compte</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Historique des commandes</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="block bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition border border-orange-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                <FaCalendarAlt />
                {new Date(order.created_at).toLocaleString('fr-FR')}
              </div>
              <span className="bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full">
                {order.status}
              </span>
            </div>

            <div className="space-y-1 mb-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                  <span>{item.quantity}x {item.name}</span>
                  <span>{item.price * item.quantity} FCFA</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-3">
              <FaMapMarkerAlt />
              {order.address}
            </div>

            <div className="flex justify-between items-center border-t border-orange-100 dark:border-gray-700 pt-3">
              <span className="text-gray-600 dark:text-gray-300 text-sm">Total</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-800 dark:text-gray-100 text-lg">{order.total} FCFA</span>
                <FaChevronRight className="text-gray-400 text-sm" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Orders;