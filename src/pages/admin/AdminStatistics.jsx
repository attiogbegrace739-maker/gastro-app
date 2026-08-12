import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaMoneyBillWave, FaClipboardList, FaUsers, FaStore } from 'react-icons/fa';
import { getAllUsers } from '../../services/userService';
import { getAllOrders } from '../../services/orderService';
import { getAllRestaurants } from '../../services/restaurantService';

function AdminStatistics() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [restaurantCount, setRestaurantCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [usersData, ordersData, restaurantsData] = await Promise.all([
          getAllUsers(token),
          getAllOrders(token),
          getAllRestaurants(),
        ]);
        setUsers(usersData);
        setOrders(ordersData);
        setRestaurantCount(restaurantsData.length);
      } catch (err) {
        // valeurs par défaut restent vides
      }
    };
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  const statusColors = {
    'En attente': 'bg-yellow-400',
    'En préparation': 'bg-blue-400',
    'Prête': 'bg-orange-400',
    'En livraison': 'bg-purple-400',
    'Livrée': 'bg-green-400',
  };

  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Statistiques globales</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMoneyBillWave className="text-green-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalRevenue} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Revenus plateforme</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaClipboardList className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{orders.length}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Commandes totales</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaUsers className="text-blue-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{users.length}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Utilisateurs</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaStore className="text-purple-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{restaurantCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Restaurants</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Commandes par statut</h2>
          {orders.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune donnée.</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status}>
                  <div className="flex justify-between text-sm text-gray-700 dark:text-gray-300 mb-1">
                    <span>{status}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${statusColors[status] || 'bg-gray-400'}`}
                      style={{ width: `${(count / orders.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Utilisateurs par rôle</h2>
          <div className="space-y-3">
            {Object.entries(roleCounts).map(([role, count]) => (
              <div key={role}>
                <div className="flex justify-between text-sm text-gray-700 dark:text-gray-300 mb-1">
                  <span className="capitalize">{role}</span>
                  <span className="font-semibold">{count}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-orange-500 h-2 rounded-full"
                    style={{ width: `${(count / users.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminStatistics;