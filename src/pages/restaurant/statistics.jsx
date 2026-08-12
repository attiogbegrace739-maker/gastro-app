import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaMoneyBillWave, FaClipboardList, FaCalendarCheck, FaUtensils } from 'react-icons/fa';
import { getRestaurantOrders } from '../../services/orderService';
import { getRestaurantReservations } from '../../services/reservationService';
import { getMyDishes } from '../../services/dishService';

function Statistics() {
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [ordersData, reservationsData, dishesData] = await Promise.all([
          getRestaurantOrders(token),
          getRestaurantReservations(token),
          getMyDishes(token),
        ]);
        setOrders(ordersData);
        setReservations(reservationsData);
        setDishes(dishesData);
      } catch (err) {
        // valeurs par défaut restent vides
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const confirmedReservations = reservations.filter((r) => r.status === 'Confirmée').length;

  const dishCounts = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      dishCounts[item.name] = (dishCounts[item.name] || 0) + item.quantity;
    });
  });
  const topDishes = Object.entries(dishCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxCount = topDishes.length > 0 ? topDishes[0][1] : 1;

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

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Statistiques</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaMoneyBillWave className="text-green-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalRevenue} FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Revenus totaux</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaClipboardList className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{totalOrders}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Commandes totales</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaCalendarCheck className="text-blue-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{confirmedReservations}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Réservations confirmées</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaUtensils className="text-purple-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{dishes.length}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Plats au menu</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Plats les plus commandés</h2>
          {topDishes.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune donnée pour l'instant.</p>
          ) : (
            <div className="space-y-3">
              {topDishes.map(([name, count]) => (
                <div key={name}>
                  <div className="flex justify-between text-sm text-gray-700 dark:text-gray-300 mb-1">
                    <span>{name}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Répartition des commandes</h2>
          {totalOrders === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune donnée pour l'instant.</p>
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
                      style={{ width: `${(count / totalOrders) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Statistics;