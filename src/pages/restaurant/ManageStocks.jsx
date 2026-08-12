import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaEdit, FaTrash, FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import { getMyStocks, createStock, updateStock, deleteStock } from '../../services/stockService';

const units = ['kg', 'g', 'l', 'ml', 'unité'];

function ManageStocks() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'kg',
    threshold: '',
  });
  const [errors, setErrors] = useState({});

  const token = localStorage.getItem('token');

  const fetchStocks = async () => {
    try {
      const data = await getMyStocks(token);
      setStocks(data);
    } catch (err) {
      setPageError(err.response?.data?.error || 'Impossible de charger les stocks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  const resetForm = () => {
    setFormData({ name: '', quantity: '', unit: 'kg', threshold: '' });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEdit = (stock) => {
    setFormData({
      name: stock.name,
      quantity: stock.quantity,
      unit: stock.unit,
      threshold: stock.threshold,
    });
    setEditingId(stock.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Le nom est requis";
    if (formData.quantity === '' || formData.quantity < 0) newErrors.quantity = "Quantité invalide";
    if (formData.threshold === '' || formData.threshold < 0) newErrors.threshold = "Seuil invalide";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const stockData = {
        ...formData,
        quantity: parseFloat(formData.quantity),
        threshold: parseFloat(formData.threshold),
      };

      try {
        if (editingId) {
          await updateStock(editingId, stockData, token);
        } else {
          await createStock(stockData, token);
        }
        resetForm();
        fetchStocks();
      } catch (err) {
        setErrors({ general: err.response?.data?.error || 'Erreur lors de l\'enregistrement' });
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStock(id, token);
      fetchStocks();
    } catch (err) {
      setPageError(err.response?.data?.error || 'Erreur lors de la suppression');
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

  const lowStockCount = stocks.filter((s) => s.is_low).length;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">Gestion des stocks</h1>
          {lowStockCount > 0 && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <FaExclamationTriangle /> {lowStockCount} ingrédient(s) en stock bas
            </p>
          )}
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-orange-500 text-white text-xs tracking-[0.1em] uppercase px-4 py-2.5 hover:bg-orange-600 transition"
          >
            <FaPlus /> Ajouter un ingrédient
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 mb-8 space-y-4 border border-orange-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xs tracking-[0.15em] uppercase text-orange-500">
              {editingId ? "Modifier l'ingrédient" : 'Nouvel ingrédient'}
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

          <div>
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Nom de l'ingrédient</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Ex: Riz, Tomates, Poulet..."
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Quantité</label>
              <input
                type="number"
                step="0.1"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="10"
              />
              {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
            </div>

            <div>
              <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Unité</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                {units.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Seuil d'alerte</label>
              <input
                type="number"
                step="0.1"
                name="threshold"
                value={formData.threshold}
                onChange={handleChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="5"
              />
              {errors.threshold && <p className="text-red-500 text-sm mt-1">{errors.threshold}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition"
          >
            {editingId ? 'Enregistrer les modifications' : "Ajouter l'ingrédient"}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {stocks.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucun ingrédient enregistré pour l'instant.</p>
        ) : (
          stocks.map((stock) => (
            <div
              key={stock.id}
              className={`bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 flex items-center gap-4 border ${
                stock.is_low ? 'border-red-300 dark:border-red-800' : 'border-orange-100 dark:border-gray-700'
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{stock.name}</h3>
                  {stock.is_low && <FaExclamationTriangle className="text-red-500" />}
                </div>
                <p className={`text-sm ${stock.is_low ? 'text-red-500 font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>
                  {stock.quantity} {stock.unit} disponible(s)
                </p>
              </div>

              <span className="text-xs text-gray-400">Seuil : {stock.threshold} {stock.unit}</span>

              <button
                onClick={() => handleEdit(stock)}
                className="text-gray-400 hover:text-orange-500 p-2"
              >
                <FaEdit />
              </button>

              <button
                onClick={() => handleDelete(stock.id)}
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

export default ManageStocks;