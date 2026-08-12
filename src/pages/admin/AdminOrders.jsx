import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { getAllOrders } from '../../services/orderService';
import Pagination from '../../components/common/Pagination';

const statusColors = {
  'En attente': 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
  'En préparation': 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  'Prête': 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  'En livraison': 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  'Livrée': 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
};

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getAllOrders(token);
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

  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);
  const paginatedOrders = orders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Toutes les commandes</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucune commande pour l'instant.</p>
      ) : (
        <>
          <div className="space-y-4">
            {paginatedOrders.map((order) => (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <FaClock />
                    {new Date(order.created_at).toLocaleString('fr-FR')}
                  </div>
                  <span className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
                      <span>{item.quantity}x {item.name}</span>
                      <span>{item.price * item.quantity} FCFA</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-3">
                  <FaMapMarkerAlt /> {order.address}
                  {order.delivery_person_id && (
                    <span className="ml-2 text-gray-400">• Livreur assigné</span>
                  )}
                </div>

                <div className="flex justify-between items-center border-t border-orange-100 dark:border-gray-700 pt-3">
                  <span className="text-gray-600 dark:text-gray-300 text-sm">Total</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-100 text-lg">{order.total} FCFA</span>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}

export default AdminOrders;