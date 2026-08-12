import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingCart } from 'react-icons/fa';
import { getAllDishes } from '../../services/dishService';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Pagination from '../../components/common/Pagination';

function Menus() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await getAllDishes();
        setDishes(data);
      } catch (err) {
        setDishes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDishes();
  }, []);

  const categories = useMemo(() => {
    const unique = [...new Set(dishes.map((d) => d.category).filter(Boolean))];
    return unique.sort();
  }, [dishes]);

  const filteredDishes = useMemo(() => {
    return dishes.filter((d) => {
      const matchesSearch =
        !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.restaurant_name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !selectedCategory || d.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [dishes, search, selectedCategory]);

  const totalPages = Math.ceil(filteredDishes.length / ITEMS_PER_PAGE);
  const paginatedDishes = filteredDishes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);

  const handleAddToCart = (dish) => {
    addToCart(
      { id: dish.id, name: dish.name, price: dish.price, image: dish.image },
      dish.restaurant_id,
      dish.restaurant_name
    );
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement des plats...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2 text-center">GastroApp</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8 text-center">
        Tous nos plats
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-5 mb-8 space-y-4 border border-orange-100 dark:border-gray-700">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un plat ou un restaurant..."
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`text-xs tracking-[0.1em] uppercase px-4 py-2 transition ${
                selectedCategory === ''
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Toutes
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs tracking-[0.1em] uppercase px-4 py-2 transition ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
        {filteredDishes.length} plat{filteredDishes.length !== 1 ? 's' : ''} trouvé{filteredDishes.length !== 1 ? 's' : ''}
      </p>

      {filteredDishes.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-10">
          Aucun plat ne correspond à votre recherche.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedDishes.map((dish) => (
              <div key={dish.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md overflow-hidden border border-orange-100 dark:border-gray-700">
                <img src={dish.image} alt={dish.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{dish.name}</h3>
                  <Link
                    to={`/restaurants/${dish.restaurant_id}`}
                    className="text-xs text-gray-500 dark:text-gray-400 hover:text-orange-500 transition"
                  >
                    {dish.restaurant_name}
                  </Link>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-orange-500 font-medium">{dish.price} FCFA</span>
                    <button
                      onClick={() => handleAddToCart(dish)}
                      className="flex items-center gap-2 bg-orange-500 text-white text-xs px-3 py-2 hover:bg-orange-600 transition"
                    >
                      <FaShoppingCart /> Ajouter
                    </button>
                  </div>
                </div>
              </div>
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

export default Menus;