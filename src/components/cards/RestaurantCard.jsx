
import { useState, useEffect } from 'react';
import { FaStar, FaMapMarkerAlt, FaHeart, FaRegHeart } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { checkFavorite, addFavorite, removeFavorite } from '../../services/favoriteService';
import { getRestaurantHours } from '../../services/openingHoursService';
import { isRestaurantOpen } from '../../utils/openingHoursHelper';

function RestaurantCard({ restaurant }) {
  const { id, name, image, cuisine, rating, address } = restaurant;
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [openStatus, setOpenStatus] = useState(null);

  useEffect(() => {
    const checkStatus = async () => {
      if (!isAuthenticated) return;
      const token = localStorage.getItem('token');
      try {
        const data = await checkFavorite(id, token);
        setIsFavorite(data.is_favorite);
        setFavoriteId(data.favorite_id);
      } catch (err) {
        // silencieux
      }
    };
    checkStatus();
  }, [id, isAuthenticated]);

  useEffect(() => {
    const fetchHours = async () => {
      try {
        const hours = await getRestaurantHours(id);
        setOpenStatus(isRestaurantOpen(hours));
      } catch (err) {
        setOpenStatus(null);
      }
    };
    fetchHours();
  }, [id]);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const token = localStorage.getItem('token');
    try {
      if (isFavorite) {
        await removeFavorite(favoriteId, token);
        setIsFavorite(false);
        setFavoriteId(null);
      } else {
        const data = await addFavorite(id, token);
        setIsFavorite(true);
        setFavoriteId(data.favorite.id);
      }
    } catch (err) {
      // silencieux
    }
  };

  return (
    <Link
      to={`/restaurants/${id}`}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 block relative"
    >
      <button
        onClick={handleToggleFavorite}
        className="absolute top-3 right-3 z-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur rounded-full p-2 shadow-md hover:scale-110 transition"
      >
        {isFavorite ? (
          <FaHeart className="text-red-500" />
        ) : (
          <FaRegHeart className="text-gray-600 dark:text-gray-300" />
        )}
      </button>

      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {openStatus !== null && (
          <span
            className={`absolute bottom-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${
              openStatus ? 'bg-green-500 text-white' : 'bg-gray-700 text-white'
            }`}
          >
            {openStatus ? 'Ouvert' : 'Fermé'}
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{name}</h3>
          <div className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            <span className="text-sm font-semibold">{rating}</span>
          </div>
        </div>

        <p className="text-sm text-orange-500 font-medium mb-2">{cuisine}</p>

        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
          <FaMapMarkerAlt />
          <span>{address}</span>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;