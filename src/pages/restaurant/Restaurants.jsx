import { useState, useEffect, useMemo } from 'react';
import { FaSearch, FaStar } from 'react-icons/fa';
import RestaurantCard from '../../components/cards/RestaurantCard';
import { getAllRestaurants } from '../../services/restaurantService';
import Pagination from '../../components/common/Pagination';

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await getAllRestaurants();
        setRestaurants(data);
      } catch (err) {
        setError('Impossible de charger les restaurants');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const cuisines = useMemo(() => {
    const unique = [...new Set(restaurants.map((r) => r.cuisine).filter(Boolean))];
    return unique.sort();
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesSearch =
        !search ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(search.toLowerCase()));

      const matchesRating = (r.rating || 0) >= minRating;

      const matchesCuisine = !selectedCuisine || r.cuisine === selectedCuisine;

      return matchesSearch && matchesRating && matchesCuisine;
    });
  }, [restaurants, search, minRating, selectedCuisine]);

  const totalPages = Math.ceil(filteredRestaurants.length / ITEMS_PER_PAGE);
  const paginatedRestaurants = filteredRestaurants.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, minRating, selectedCuisine]);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement des restaurants...</p>;
  }

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8 text-center">
        Nos Restaurants
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-5 mb-8 space-y-4 border border-orange-100 dark:border-gray-700">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un restaurant ou un type de cuisine..."
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm text-gray-600 dark:text-gray-300 font-medium mb-1 block">Type de cuisine</label>
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="">Toutes les cuisines</option>
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="text-sm text-gray-600 dark:text-gray-300 font-medium mb-1 block">Note minimum</label>
            <div className="flex gap-2">
              {[0, 3, 4, 4.5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(rating)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    minRating === rating
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {rating === 0 ? (
                    'Toutes'
                  ) : (
                    <>
                      <FaStar className="text-xs" /> {rating}+
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
        {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} trouvé{filteredRestaurants.length !== 1 ? 's' : ''}
      </p>

      {filteredRestaurants.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-10">
          Aucun restaurant ne correspond à votre recherche.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}

export default Restaurants;