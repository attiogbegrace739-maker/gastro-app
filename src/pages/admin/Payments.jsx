import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaMoneyBillWave, FaMobileAlt, FaCreditCard } from 'react-icons/fa';
import { getAllOrders } from '../../services/orderService';

const methodIcons = {
  cash: FaMoneyBillWave,
  mobile: FaMobileAlt,
  card: FaCreditCard,
};

const methodLabels = {
  cash: 'Paiement à la livraison',
  mobile: 'Mobile Money',
  card: 'Carte bancaire',
};

function Payments() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const commission = Math.round(totalRevenue * 0.1);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Paiements</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalRevenue} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Volume total transactions</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{commission} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Commission plateforme (10%)</p>
        </div>
      </div>

      <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Historique des transactions</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucune transaction pour l'instant.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const Icon = methodIcons[order.payment_method] || FaMoneyBillWave;
            return (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 flex items-center gap-4 border border-orange-100 dark:border-gray-700">
                <div className="bg-orange-50 dark:bg-orange-900/30 text-orange-500 rounded-full p-3">
                  <Icon />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {methodLabels[order.payment_method] || 'Méthode inconnue'}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(order.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
                <span className="font-semibold text-gray-800 dark:text-gray-100">{order.total} FCFA</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Payments;