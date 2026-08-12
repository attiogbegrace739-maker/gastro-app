import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaMapMarkerAlt, FaCheckCircle, FaUtensils } from 'react-icons/fa';
import { getRestaurantOrders, updateOrderStatus } from '../../services/orderService';

const statusFlow = {
  'En attente': { next: 'En préparation', label: 'Accepter', icon: FaCheckCircle },
  'En préparation': { next: 'Prête', label: 'Marquer prête', icon: FaUtensils },
  'Prête': null,
  'En livraison': null,
  'Livrée': null,
};

const statusColors = {
  'En attente': 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
  'En préparation': 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  'Prête': 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  'En livraison': 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  'Livrée': 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
};

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');

  const token = localStorage.getItem('token');

  const fetchOrders = async () => {
    try {
      const data = await getRestaurantOrders(token);
      setOrders(data);
    } catch (err) {
      setPageError(err.response?.data?.error || 'Impossible de charger les commandes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus, token);
      fetchOrders();
    } catch (err) {
      setPageError(err.response?.data?.error || 'Erreur lors de la mise à jour');
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (pageError) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-red-500 mb-4">{pageError}</p>
        <Link to="/restaurateur" className="text-orange-500 hover:underline">
          Retour au tableau de bord
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Gestion des commandes</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucune commande pour l'instant.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const step = statusFlow[order.status];
            return (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <FaClock />
                    {new Date(order.created_at).toLocaleString('fr-FR')}
                  </div>
                  <span className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full ${statusColors[order.status]}`}>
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

                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4">
                  <FaMapMarkerAlt />
                  {order.address}
                </div>

                <div className="flex items-center justify-between border-t border-orange-100 dark:border-gray-700 pt-3">
                  <span className="font-semibold text-gray-800 dark:text-gray-100 text-lg">{order.total} FCFA</span>

                  {step && (
                    <button
                      onClick={() => handleUpdateStatus(order.id, step.next)}
                      className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase font-semibold px-4 py-2.5 bg-orange-500 text-white hover:bg-orange-600 transition"
                    >
                      <step.icon /> {step.label}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ManageOrders;