import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaUsers, FaClipboardList, FaTimesCircle } from 'react-icons/fa';
import { getMyReservations, cancelReservation } from '../../services/reservationService';

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  const fetchReservations = async () => {
    try {
      const data = await getMyReservations(token);
      setReservations(data);
    } catch (err) {
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelReservation(id, token);
      fetchReservations();
    } catch (err) {
      // silencieux, la liste ne changera simplement pas
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (reservations.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <FaClipboardList className="text-gray-300 dark:text-gray-600 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">Aucune réservation</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Réservez une table depuis la page d'un restaurant.</p>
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
    <div className="max-w-3xl mx-auto px-6 py-12">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">Mon compte</p>
      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Mes Réservations</h1>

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

            <span
              className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full ${
                res.status === 'Annulée' || res.status === 'Refusée'
                  ? 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  : res.status === 'Confirmée'
                  ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                  : 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
              }`}
            >
              {res.status}
            </span>

            {(res.status === 'En attente' || res.status === 'Confirmée') && (
              <button
                onClick={() => handleCancel(res.id)}
                className="flex items-center gap-1 text-gray-400 hover:text-red-500 text-sm transition"
              >
                <FaTimesCircle /> Annuler
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reservations;