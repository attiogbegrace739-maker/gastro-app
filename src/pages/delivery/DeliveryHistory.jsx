import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaHistory, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { getDeliveryHistory } from '../../services/orderService';

function DeliveryHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getDeliveryHistory(token);
        setOrders(data);
      } catch (err) {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/livreur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Historique des livraisons</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <FaHistory className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Aucune livraison terminée pour l'instant.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                  <FaClock />
                  {new Date(order.created_at).toLocaleString('fr-FR')}
                </div>
                <span className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full">
                  Livrée
                </span>
              </div>

              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-3">
                <FaMapMarkerAlt />
                {order.address}
              </div>

              <div className="flex justify-between items-center border-t border-orange-100 dark:border-gray-700 pt-3">
                <span className="text-gray-600 dark:text-gray-300 text-sm">Total</span>
                <span className="font-semibold text-gray-800 dark:text-gray-100 text-lg">{order.total} FCFA</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DeliveryHistory;