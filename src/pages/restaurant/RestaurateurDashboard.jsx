import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyRestaurant } from '../../services/restaurantService';
import { getMyDishes } from '../../services/dishService';
import { getRestaurantOrders } from '../../services/orderService';
import { getRestaurantReservations } from '../../services/reservationService';
import { FaUtensils, FaClipboardList, FaCalendarAlt, FaChartLine, FaBoxes, FaStore, FaClock } from 'react-icons/fa';

function RestaurateurDashboard() {
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [dishCount, setDishCount] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [todayReservations, setTodayReservations] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getMyRestaurant(token);
        setRestaurant(data.restaurant);

        if (data.restaurant) {
          const [dishData, orders, reservations] = await Promise.all([
            getMyDishes(token),
            getRestaurantOrders(token),
            getRestaurantReservations(token),
          ]);

          setDishCount(dishData.length);
          setPendingOrders(orders.filter((o) => o.status !== 'Livrée').length);

          const today = new Date().toISOString().split('T')[0];
          setTodayReservations(
            reservations.filter((r) => r.date === today && r.status !== 'Annulée').length
          );
        }
      } catch (err) {
        setRestaurant(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (!restaurant) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <FaStore className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
          Bienvenue, {user?.name} !
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Vous n'avez pas encore créé votre restaurant. Créez-le pour commencer à gérer vos plats, commandes et réservations.
        </p>
        <Link
          to="/restaurateur/creer"
          className="border border-orange-500 text-orange-600 dark:text-orange-400 text-xs tracking-[0.15em] uppercase px-6 py-3.5 hover:bg-orange-500 hover:text-white transition inline-block"
        >
          Créer mon restaurant
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Espace restaurateur</p>
          <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
            Bonjour, {user?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">{restaurant.name}</p>
        </div>
        <Link to="/restaurateur/modifier" className="text-xs tracking-[0.1em] uppercase text-orange-500 hover:underline">
          Modifier mon restaurant
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaClipboardList className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{pendingOrders}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Commandes en attente</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaCalendarAlt className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{todayReservations}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Réservations du jour</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaUtensils className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{dishCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Plats au menu</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center border border-orange-100 dark:border-gray-700">
          <FaChartLine className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">0 FCFA</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Revenus du jour</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/restaurateur/plats"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaUtensils className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Gérer mes plats</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Ajouter, modifier, supprimer</p>
          </div>
        </Link>

        <Link
          to="/restaurateur/commandes"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaClipboardList className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Commandes</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Suivre et traiter</p>
          </div>
        </Link>

        <Link
          to="/restaurateur/reservations"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaCalendarAlt className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Réservations</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Voir les tables réservées</p>
          </div>
        </Link>

        <Link
          to="/restaurateur/stocks"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaBoxes className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Stocks</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Gérer les ingrédients</p>
          </div>
        </Link>

        <Link
          to="/restaurateur/horaires"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaClock className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Horaires</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Définir les heures d'ouverture</p>
          </div>
        </Link>

        <Link
          to="/restaurateur/statistiques"
          className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition flex items-center gap-4 border border-orange-100 dark:border-gray-700"
        >
          <FaChartLine className="text-orange-500 text-2xl" />
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Statistiques</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Suivre les performances</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default RestaurateurDashboard;