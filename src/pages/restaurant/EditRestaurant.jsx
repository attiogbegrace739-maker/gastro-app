import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaStore, FaUtensils, FaMapMarkerAlt, FaAlignLeft, FaArrowLeft } from 'react-icons/fa';
import ImageUpload from '../../components/common/ImageUpload';
import { getMyRestaurant, updateRestaurant } from '../../services/restaurantService';

function EditRestaurant() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisine: '',
    image: '',
    address: '',
  });
  const [restaurantId, setRestaurantId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurant = async () => {
      const token = localStorage.getItem('token');
      try {
        const data = await getMyRestaurant(token);
        if (data.restaurant) {
          setRestaurantId(data.restaurant.id);
          setFormData({
            name: data.restaurant.name || '',
            description: data.restaurant.description || '',
            cuisine: data.restaurant.cuisine || '',
            image: data.restaurant.image || '',
            address: data.restaurant.address || '',
          });
        } else {
          navigate('/restaurateur/creer');
        }
      } catch (err) {
        navigate('/restaurateur');
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurant();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Le nom est requis";
    if (!formData.cuisine) newErrors.cuisine = "Le type de cuisine est requis";
    if (!formData.image) newErrors.image = "L'URL de l'image est requise";
    if (!formData.address) newErrors.address = "L'adresse est requise";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSaving(true);
      try {
        const token = localStorage.getItem('token');
        await updateRestaurant(restaurantId, formData, token);
        setSuccess(true);
      } catch (error) {
        setErrors({
          general: error.response?.data?.error || 'Erreur lors de la mise à jour',
        });
      } finally {
        setSaving(false);
      }
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Modifier mon restaurant</h1>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-8 space-y-5 border border-orange-100 dark:border-gray-700">
        {success && (
          <div className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm px-4 py-3 rounded-sm">
            Restaurant mis à jour avec succès !
          </div>
        )}

        {errors.general && (
          <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-sm">
            {errors.general}
          </div>
        )}

        <div>
          <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
            <FaStore /> Nom du restaurant
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
            <FaAlignLeft /> Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
            <FaUtensils /> Type de cuisine
          </label>
          <input
            type="text"
            name="cuisine"
            value={formData.cuisine}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {errors.cuisine && <p className="text-red-500 text-sm mt-1">{errors.cuisine}</p>}
        </div>

        <ImageUpload
          value={formData.image}
          onChange={(url) => setFormData({ ...formData, image: url })}
          error={errors.image}
        />
        <div>
          <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
            <FaMapMarkerAlt /> Adresse
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition disabled:opacity-50"
        >
          {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
        </button>
      </form>
    </div>
  );
}

export default EditRestaurant;