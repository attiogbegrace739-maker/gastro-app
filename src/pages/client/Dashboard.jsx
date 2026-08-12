import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyOrders } from '../../services/orderService';
import { getMyReservations } from '../../services/reservationService';
import { getMyFavorites } from '../../services/favoriteService';
import { FaUser, FaShoppingBag, FaHeart, FaMapMarkerAlt } from 'react-icons/fa';

function Dashboard() {
  const { user } = useAuth();
  const [orderCount, setOrderCount] = useState(0);
  const [reservationCount, setReservationCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [orders, reservations, favorites] = await Promise.all([
          getMyOrders(token),
          getMyReservations(token),
          getMyFavorites(token),
        ]);
        setOrderCount(orders.length);
        setReservationCount(reservations.length);
        setFavoriteCount(favorites.length);
      } catch (err) {
        // valeurs par défaut restent à 0
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Espace personnel</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
        Bonjour, {user?.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">Voici un aperçu de votre activité.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Link to="/orders" className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center hover:shadow-lg transition border border-orange-100 dark:border-gray-700">
          <FaShoppingBag className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{orderCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Commandes</p>
        </Link>

        <Link to="/favorites" className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center hover:shadow-lg transition border border-orange-100 dark:border-gray-700">
          <FaHeart className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{favoriteCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Favoris</p>
        </Link>

        <Link to="/reservations" className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center hover:shadow-lg transition border border-orange-100 dark:border-gray-700">
          <FaMapMarkerAlt className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{reservationCount}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Réservations</p>
        </Link>

        <Link to="/profile" className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 text-center hover:shadow-lg transition border border-orange-100 dark:border-gray-700">
          <FaUser className="text-orange-500 text-2xl mx-auto mb-3" />
          <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{user?.email}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs tracking-[0.1em] uppercase mt-1">Mon compte</p>
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-8 border border-orange-100 dark:border-gray-700">
        <h2 className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-4">Activité récente</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Vous n'avez pas encore de commandes ou de réservations. Explorez nos{' '}
          <a href="/restaurants" className="text-orange-500 hover:underline">
            restaurants
          </a>{' '}
          pour commencer !
        </p>
      </div>
    </div>
  );
}

export default Dashboard;