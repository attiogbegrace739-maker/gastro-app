import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getAllUsers } from '../../services/userService';
import { getAllRestaurants } from '../../services/restaurantService';
import { getAllOrders } from '../../services/orderService';
import {
  FaUsers, FaStore, FaMotorcycle, FaClipboardList,
  FaMoneyBillWave, FaChartLine, FaCog,
} from 'react-icons/fa';

function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [restaurantCount, setRestaurantCount] = useState(0);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [usersData, restaurantsData, ordersData] = await Promise.all([
          getAllUsers(token),
          getAllRestaurants(),
          getAllOrders(token),
        ]);
        setUsers(usersData);
        setRestaurantCount(restaurantsData.length);
        setOrders(ordersData);
      } catch (err) {
        // valeurs par défaut restent vides
      }
    };
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const livreurs = users.filter((u) => u.role === 'livreur').length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Espace administrateur</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
        Bonjour, {user?.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">Vue d'ensemble de la plateforme GastroApp.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaUsers className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{users.length}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Utilisateurs</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaStore className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{restaurantCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Restaurants</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMotorcycle className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{livreurs}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Livreurs</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMoneyBillWave className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalRevenue} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Revenus plateforme</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/utilisateurs"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaUsers className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Utilisateurs</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Gérer les comptes</p>
          </div>
        </Link>

        <Link
          to="/admin/restaurants"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaStore className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Restaurants</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Gérer les établissements</p>
          </div>
        </Link>

        <Link
          to="/admin/commandes"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaClipboardList className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Commandes</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Suivi global</p>
          </div>
        </Link>

        <Link
          to="/admin/paiements"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaMoneyBillWave className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Paiements</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Transactions</p>
          </div>
        </Link>

        <Link
          to="/admin/statistiques"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaChartLine className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Statistiques</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Vue globale</p>
          </div>
        </Link>

        <Link
          to="/admin/parametres"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaCog className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Paramètres</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Configuration</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;