import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaHeartBroken } from 'react-icons/fa';
import RestaurantCard from '../../components/cards/RestaurantCard';
import { getMyFavorites } from '../../services/favoriteService';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getMyFavorites(token);
        setFavorites(data);
      } catch (err) {
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (favorites.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <FaHeartBroken className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Aucun favori pour l'instant</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Ajoutez des restaurants à vos favoris en cliquant sur le cœur.
        </p>
        <Link
          to="/restaurants"
          className="border border-orange-500 text-orange-600 dark:text-orange-400 text-xs tracking-[0.15em] uppercase px-6 py-3.5 hover:bg-orange-500 hover:text-white transition inline-block"
        >
          Voir les restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Mon compte</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8 flex items-center gap-3">
        <FaHeart className="text-orange-500 text-2xl" /> Mes Favoris
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;