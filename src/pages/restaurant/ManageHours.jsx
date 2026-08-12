import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaCheckCircle } from 'react-icons/fa';
import { getMyHours, saveHours } from '../../services/openingHoursService';
import { dayNames } from '../../utils/openingHoursHelper';

function ManageHours() {
  const [days, setDays] = useState(
    dayNames.map((_, index) => ({
      day_of_week: index,
      open_time: '09:00',
      close_time: '22:00',
      is_closed: false,
    }))
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [pageError, setPageError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchHours = async () => {
      try {
        const data = await getMyHours(token);
        if (data.length > 0) {
          setDays(
            dayNames.map((_, index) => {
              const existing = data.find((d) => d.day_of_week === index);
              return existing || {
                day_of_week: index,
                open_time: '09:00',
                close_time: '22:00',
                is_closed: false,
              };
            })
          );
        }
      } catch (err) {
        setPageError(err.response?.data?.error || 'Impossible de charger les horaires');
      } finally {
        setLoading(false);
      }
    };
    fetchHours();
  }, []);

  const handleDayChange = (index, field, value) => {
    const updated = [...days];
    updated[index] = { ...updated[index], [field]: value };
    setDays(updated);
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveHours(days, token);
      setSuccess(true);
    } catch (err) {
      setPageError(err.response?.data?.error || "Erreur lors de l'enregistrement");
    } finally {
      setSaving(false);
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
    <div className="max-w-2xl mx-auto px-6 py-12">
      <Link to="/restaurateur" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="flex items-center gap-3 text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
        <FaClock className="text-orange-500 text-2xl" /> Horaires d'ouverture
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Définissez vos horaires pour chaque jour de la semaine.</p>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 space-y-4 border border-orange-100 dark:border-gray-700">
        {success && (
          <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-3 rounded-sm">
            <FaCheckCircle /> Horaires enregistrés avec succès !
          </div>
        )}

        {days.map((day, index) => (
          <div key={index} className="flex items-center gap-4 py-3 border-b border-orange-50 dark:border-gray-700 last:border-0">
            <span className="w-24 font-medium text-gray-700 dark:text-gray-200">{dayNames[index]}</span>

            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <input
                type="checkbox"
                checked={day.is_closed}
                onChange={(e) => handleDayChange(index, 'is_closed', e.target.checked)}
                className="accent-orange-500"
              />
              Fermé
            </label>

            {!day.is_closed && (
              <>
                <input
                  type="time"
                  value={day.open_time || ''}
                  onChange={(e) => handleDayChange(index, 'open_time', e.target.value)}
                  className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <span className="text-gray-400">à</span>
                <input
                  type="time"
                  value={day.close_time || ''}
                  onChange={(e) => handleDayChange(index, 'close_time', e.target.value)}
                  className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition disabled:opacity-50 mt-6"
        >
          {saving ? 'Enregistrement...' : 'Enregistrer les horaires'}
        </button>
      </form>
    </div>
  );
}

export default ManageHours;