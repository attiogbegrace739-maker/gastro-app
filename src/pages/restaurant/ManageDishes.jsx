import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaEdit, FaTrash, FaTimes, FaTags } from 'react-icons/fa';
import ImageUpload from '../../components/common/ImageUpload';
import { getMyDishes, createDish, updateDish, deleteDish } from '../../services/dishService';
import { getMyCategories, createCategory, deleteCategory } from '../../services/categoryService';

function ManageDishes() {
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
  });
  const [errors, setErrors] = useState({});

  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const token = localStorage.getItem('token');

  const fetchAll = async () => {
    try {
      const [dishData, categoryData] = await Promise.all([
        getMyDishes(token),
        getMyCategories(token),
      ]);
      setDishes(dishData);
      setCategories(categoryData);
      if (categoryData.length > 0 && !formData.category) {
        setFormData((prev) => ({ ...prev, category: categoryData[0].name }));
      }
    } catch (err) {
      setPageError(err.response?.data?.error || "Impossible de charger vos données");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const resetForm = () => {
    setFormData({ name: '', price: '', category: categories[0]?.name || '', image: '' });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEdit = (dish) => {
    setFormData({
      name: dish.name,
      price: dish.price,
      category: dish.category,
      image: dish.image,
    });
    setEditingId(dish.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Le nom est requis";
    if (!formData.price || formData.price <= 0) newErrors.price = "Prix invalide";
    if (!formData.image) newErrors.image = "L'URL de l'image est requise";
    if (!formData.category) newErrors.category = "Choisissez une catégorie";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const dishData = { ...formData, price: parseInt(formData.price) };

      try {
        if (editingId) {
          await updateDish(editingId, dishData, token);
        } else {
          await createDish(dishData, token);
        }
        resetForm();
        fetchAll();
      } catch (err) {
        setErrors({ general: err.response?.data?.error || 'Erreur lors de l\'enregistrement' });
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDish(id, token);
      fetchAll();
    } catch (err) {
      setPageError(err.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  const handleToggleAvailability = async (dish) => {
    try {
      await updateDish(dish.id, { available: !dish.available }, token);
      fetchAll();
    } catch (err) {
      setPageError(err.response?.data?.error || 'Erreur lors de la mise à jour');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setCategoryError('');
    if (!newCategoryName.trim()) {
      setCategoryError('Le nom est requis');
      return;
    }

    try {
      await createCategory(newCategoryName.trim(), token);
      setNewCategoryName('');
      fetchAll();
    } catch (err) {
      setCategoryError(err.response?.data?.error || 'Erreur lors de la création');
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await deleteCategory(id, token);
      fetchAll();
    } catch (err) {
      setCategoryError(err.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (pageError) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-red-500 mb-4">{pageError}</p>
        <Link to="/restaurateur" className="text-orange-500 hover:underline">
          Retour au tableau de bord
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">Gestion des plats</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setShowCategoryManager(!showCategoryManager)}
            className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs tracking-[0.1em] uppercase px-4 py-2.5 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            <FaTags /> Catégories
          </button>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-orange-500 text-white text-xs tracking-[0.1em] uppercase px-4 py-2.5 hover:bg-orange-600 transition"
            >
              <FaPlus /> Ajouter un plat
            </button>
          )}
        </div>
      </div>

      {showCategoryManager && (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 mb-8 border border-orange-100 dark:border-gray-700">
          <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500 mb-4">Mes catégories</h2>

          <form onSubmit={handleAddCategory} className="flex gap-3 mb-4">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Ex: Entrées, Desserts..."
              className="flex-1 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              type="submit"
              className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-4 py-2 hover:bg-orange-600 transition"
            >
              Ajouter
            </button>
          </form>

          {categoryError && <p className="text-red-500 text-sm mb-3">{categoryError}</p>}

          {categories.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm">Aucune catégorie pour l'instant.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.id}
                  className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm px-3 py-1 rounded-full"
                >
                  {cat.name}
                  <button onClick={() => handleDeleteCategory(cat.id)} className="hover:text-red-500">
                    <FaTimes size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 mb-8 space-y-4 border border-orange-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500">
              {editingId ? 'Modifier le plat' : 'Nouveau plat'}
            </h2>
            <button type="button" onClick={resetForm} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <FaTimes />
            </button>
          </div>

          {errors.general && (
            <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-sm">
              {errors.general}
            </div>
          )}

          <ImageUpload
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
            error={errors.image}
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Prix (FCFA)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="5000"
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Catégorie</label>
              {categories.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-600 rounded-sm px-4 py-2">
                  Créez d'abord une catégorie ci-dessus
                </p>
              ) : (
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              )}
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">URL de l'image</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="https://..."
            />
            {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition"
          >
            {editingId ? 'Enregistrer les modifications' : 'Ajouter le plat'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {dishes.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucun plat pour l'instant.</p>
        ) : (
          dishes.map((dish) => (
            <div key={dish.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 flex items-center gap-4 border border-orange-100 dark:border-gray-700">
              <img src={dish.image} alt={dish.name} className="w-20 h-20 object-cover rounded-sm" />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{dish.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{dish.category}</p>
                <p className="text-orange-500 font-medium">{dish.price} FCFA</p>
              </div>

              <button
                onClick={() => handleToggleAvailability(dish)}
                className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full transition ${
                  dish.available
                    ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {dish.available ? 'Disponible' : 'Indisponible'}
              </button>

              <button
                onClick={() => handleEdit(dish)}
                className="text-gray-400 hover:text-orange-500 p-2"
              >
                <FaEdit />
              </button>

              <button
                onClick={() => handleDelete(dish.id)}
                className="text-gray-400 hover:text-red-500 p-2"
              >
                <FaTrash />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ManageDishes;