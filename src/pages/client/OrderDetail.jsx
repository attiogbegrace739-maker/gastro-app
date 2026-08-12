import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';
import { getMyOrders } from '../../services/orderService';
import OrderTracker from '../../components/common/OrderTracker';

function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem('token');
      try {
        const orders = await getMyOrders(token);
        const found = orders.find((o) => o.id === parseInt(id));
        setOrder(found || null);
      } catch (err) {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Commande introuvable.</p>
        <Link to="/orders" className="text-orange-500 hover:underline">
          Retour à mes commandes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <Link to="/orders" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour à mes commandes
      </Link>

      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Suivi de commande</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Commande #{order.id}</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
        {new Date(order.created_at).toLocaleString('fr-FR')}
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 mb-6 border border-orange-100 dark:border-gray-700">
        <OrderTracker status={order.status} />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 mb-6 border border-orange-100 dark:border-gray-700">
        <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Détails</h2>

        <div className="space-y-2 mb-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
              <span>{item.quantity}x {item.name}</span>
              <span>{item.price * item.quantity} FCFA</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-2">
          <FaMapMarkerAlt /> {order.address}
        </div>

        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4">
          <FaMoneyBillWave /> {order.payment_method === 'cash' ? 'Paiement à la livraison' : order.payment_method === 'mobile' ? 'Mobile Money' : 'Carte bancaire'}
        </div>

        <div className="flex justify-between items-center border-t border-orange-100 dark:border-gray-700 pt-4">
          <span className="text-gray-600 dark:text-gray-300 text-sm">Total</span>
          <span className="font-semibold text-gray-800 dark:text-gray-100 text-xl">{order.total} FCFA</span>
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;