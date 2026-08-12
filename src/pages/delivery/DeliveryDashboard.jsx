import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getAvailableOrders, getMyDeliveries, getDeliveryHistory } from '../../services/orderService';
import { FaBoxOpen, FaMotorcycle, FaHistory, FaMoneyBillWave } from 'react-icons/fa';

function DeliveryDashboard() {
  const { user } = useAuth();
  const [availableCount, setAvailableCount] = useState(0);
  const [ongoingCount, setOngoingCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [available, ongoing, history] = await Promise.all([
          getAvailableOrders(token),
          getMyDeliveries(token),
          getDeliveryHistory(token),
        ]);
        setAvailableCount(available.length);
        setOngoingCount(ongoing.length);
        setCompletedCount(history.length);
      } catch (err) {
        // valeurs par défaut déjà à 0
      }
    };
    fetchData();
  }, []);

  const totalEarnings = completedCount * 500;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Espace livreur</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
        Bonjour, {user?.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">Voici un aperçu de votre activité.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaBoxOpen className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{availableCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Disponibles</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMotorcycle className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{ongoingCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">En cours</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaHistory className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{completedCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Terminées</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMoneyBillWave className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalEarnings} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Gains totaux</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/livreur/disponibles"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaBoxOpen className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Commandes disponibles</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Prendre une livraison</p>
          </div>
        </Link>

        <Link
          to="/livreur/mes-livraisons"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaMotorcycle className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Mes livraisons</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Suivre en cours</p>
          </div>
        </Link>

        <Link
          to="/livreur/historique"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaHistory className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Historique</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Livraisons passées</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default DeliveryDashboard;