import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaMapMarkerAlt } from 'react-icons/fa';
import { getAllRestaurants } from '../../services/restaurantService';

function ManageRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await getAllRestaurants();
        setRestaurants(data);
      } catch (err) {
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Gestion des restaurants</h1>

      {loading ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-10">Chargement...</p>
      ) : restaurants.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-10">Aucun restaurant pour l'instant.</p>
      ) : (
        <div className="space-y-4">
          {restaurants.map((r) => (
            <div key={r.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 flex items-center gap-4 border border-orange-100 dark:border-gray-700">
              <img src={r.image} alt={r.name} className="w-20 h-20 object-cover rounded-sm" />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{r.name}</h3>
                <p className="text-sm text-orange-500">{r.cuisine}</p>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mt-1">
                  <FaMapMarkerAlt /> {r.address}
                </div>
              </div>

              <div className="flex items-center gap-1 text-orange-500">
                <FaStar />
                <span className="font-semibold text-gray-800 dark:text-gray-100">{r.rating}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-gray-400 text-sm mt-6 text-center">
        La gestion complète (suppression/modération) sera disponible prochainement.
      </p>
    </div>
  );
}

export default ManageRestaurants;