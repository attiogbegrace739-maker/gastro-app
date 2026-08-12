import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaUsers, FaCheck, FaTimes } from 'react-icons/fa';
import { getRestaurantReservations, updateReservationStatus } from '../../services/reservationService';

const statusColors = {
  'En attente': 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
  'Confirmée': 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  'Refusée': 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  'Annulée': 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400',
};

function ManageReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');

  const token = localStorage.getItem('token');

  const fetchReservations = async () => {
    try {
      const data = await getRestaurantReservations(token);
      setReservations(data);
    } catch (err) {
      setPageError(err.response?.data?.error || 'Impossible de charger les réservations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateReservationStatus(id, status, token);
      fetchReservations();
    } catch (err) {
      setPageError(err.response?.data?.error || 'Erreur lors de la mise à jour');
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

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Gestion des réservations</h1>

      {reservations.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-10">Aucune réservation pour l'instant.</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((res) => (
            <div key={res.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 flex items-center gap-4 border border-orange-100 dark:border-gray-700">
              <div className="flex-1">
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt /> {res.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock /> {res.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUsers /> {res.guests} pers.
                  </span>
                </div>
              </div>

              <span className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full ${statusColors[res.status]}`}>
                {res.status}
              </span>

              {res.status === 'En attente' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateStatus(res.id, 'Confirmée')}
                    className="flex items-center gap-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs tracking-[0.1em] uppercase font-semibold px-3 py-2 hover:bg-green-100 dark:hover:bg-green-900/50 transition"
                  >
                    <FaCheck /> Confirmer
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(res.id, 'Refusée')}
                    className="flex items-center gap-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs tracking-[0.1em] uppercase font-semibold px-3 py-2 hover:bg-red-100 dark:hover:bg-red-900/50 transition"
                  >
                    <FaTimes /> Refuser
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageReservations;