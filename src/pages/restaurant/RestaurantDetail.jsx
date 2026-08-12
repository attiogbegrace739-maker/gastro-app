import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaArrowLeft, FaShoppingCart, FaCalendarAlt, FaClock, FaUsers, FaCheckCircle, FaRegStar, FaHeart, FaRegHeart } from 'react-icons/fa';
import { getRestaurantById } from '../../services/restaurantService';
import { createReservation } from '../../services/reservationService';
import { getRestaurantReviews, createReview, checkMyReview } from '../../services/reviewService';
import { checkFavorite, addFavorite, removeFavorite } from '../../services/favoriteService';
import { getRestaurantHours } from '../../services/openingHoursService';
import { isRestaurantOpen, dayNames } from '../../utils/openingHoursHelper';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [showReservationForm, setShowReservationForm] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [formData, setFormData] = useState({ date: '', time: '', guests: 2 });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [canReview, setCanReview] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [hours, setHours] = useState([]);
  const [openStatus, setOpenStatus] = useState(null);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const data = await getRestaurantById(id);
        setRestaurant(data);

        const reviewsData = await getRestaurantReviews(id);
        setReviews(reviewsData);

        const hoursData = await getRestaurantHours(id);
        setHours(hoursData);
        setOpenStatus(isRestaurantOpen(hoursData));

        if (isAuthenticated) {
          const token = localStorage.getItem('token');
          const status = await checkMyReview(id, token);
          setCanReview(status.can_review);
          setHasReviewed(status.has_reviewed);

          const favStatus = await checkFavorite(id, token);
          setIsFavorite(favStatus.is_favorite);
          setFavoriteId(favStatus.favorite_id);
        }
      } catch (err) {
        setRestaurant(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurant();
  }, [id, isAuthenticated]);

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Restaurant introuvable</h2>
        <Link to="/restaurants" className="text-orange-500 hover:underline mt-4 inline-block">
          Retour à la liste
        </Link>
      </div>
    );
  }

  const handleAddToCart = (dish) => {
    addToCart(dish, restaurant.id, restaurant.name);
  };

  const handleReservationChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReservationClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setShowReservationForm(true);
  };

  const handleReservationSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.date) newErrors.date = "La date est requise";
    if (!formData.time) newErrors.time = "L'heure est requise";
    if (!formData.guests || formData.guests < 1) newErrors.guests = "Au moins 1 personne";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      try {
        const token = localStorage.getItem('token');
        await createReservation({
          restaurant_id: restaurant.id,
          date: formData.date,
          time: formData.time,
          guests: formData.guests,
        }, token);

        setReservationSuccess(true);
        setShowReservationForm(false);
      } catch (error) {
        setErrors({
          general: error.response?.data?.error || 'Erreur lors de la réservation',
        });
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');

    if (reviewForm.rating === 0) {
      setReviewError('Veuillez sélectionner une note');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await createReview({
        restaurant_id: restaurant.id,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
      }, token);

      const reviewsData = await getRestaurantReviews(id);
      setReviews(reviewsData);
      setReviewSuccess(true);
      setCanReview(false);
      setHasReviewed(true);

      const updated = await getRestaurantById(id);
      setRestaurant(updated);
    } catch (error) {
      setReviewError(error.response?.data?.error || "Erreur lors de l'envoi de l'avis");
    }
  };

  const handleToggleFavorite = async () => {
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
        const data = await addFavorite(restaurant.id, token);
        setIsFavorite(true);
        setFavoriteId(data.favorite.id);
      }
    } catch (err) {
      // silencieux
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <Link to="/restaurants" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour aux restaurants
      </Link>

      <div className="relative mb-6">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-72 object-cover rounded-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-sm" />
        {openStatus !== null && (
          <span
            className={`absolute bottom-4 left-4 text-xs tracking-[0.1em] uppercase font-medium px-3 py-1.5 rounded-full ${
              openStatus ? 'bg-green-600 text-white' : 'bg-gray-800 text-white'
            }`}
          >
            {openStatus ? 'Ouvert maintenant' : 'Fermé actuellement'}
          </span>
        )}
      </div>

      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2">{restaurant.cuisine}</p>
          <h1 className="text-4xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">{restaurant.name}</h1>
        </div>
        <div className="flex items-center gap-4 pt-1">
          <button onClick={handleToggleFavorite} className="text-2xl">
            {isFavorite ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-400 hover:text-red-400 transition" />
            )}
          </button>
          <div className="flex items-center gap-1 text-orange-500">
            <FaStar />
            <span className="font-semibold text-gray-800 dark:text-gray-100">{restaurant.rating || 0}</span>
            <span className="text-gray-400 text-sm">({reviews.length})</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-6">
        <FaMapMarkerAlt />
        <span>{restaurant.address}</span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl">{restaurant.description}</p>

      {hours.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 mb-8 max-w-sm border border-orange-100 dark:border-gray-700">
          <h3 className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-4">Horaires d'ouverture</h3>
          <div className="space-y-2 text-sm">
            {hours
              .sort((a, b) => a.day_of_week - b.day_of_week)
              .map((h) => (
                <div key={h.day_of_week} className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>{dayNames[h.day_of_week]}</span>
                  <span>
                    {h.is_closed ? 'Fermé' : `${h.open_time} - ${h.close_time}`}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {reservationSuccess && (
        <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-3 rounded-sm mb-6">
          <FaCheckCircle />
          Réservation confirmée ! Retrouvez-la dans{' '}
          <Link to="/reservations" className="underline font-medium">mes réservations</Link>.
        </div>
      )}

      <div className="mb-12">
        {!showReservationForm ? (
          <button
            onClick={handleReservationClick}
            className="flex items-center gap-2 border border-orange-500 text-orange-600 dark:text-orange-400 text-xs tracking-[0.15em] uppercase px-6 py-3.5 hover:bg-orange-500 hover:text-white transition"
          >
            <FaCalendarAlt /> Réserver une table
          </button>
        ) : (
          <form
            onSubmit={handleReservationSubmit}
            className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 space-y-4 max-w-md border border-orange-100 dark:border-gray-700"
          >
            <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Réserver une table</h3>

            {errors.general && (
              <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-sm">
                {errors.general}
              </div>
            )}

            <div>
              <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                <FaCalendarAlt /> Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleReservationChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                <FaClock /> Heure
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleReservationChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">
                <FaUsers /> Nombre de personnes
              </label>
              <input
                type="number"
                name="guests"
                min="1"
                value={formData.guests}
                onChange={handleReservationChange}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors.guests && <p className="text-red-500 text-sm mt-1">{errors.guests}</p>}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3 hover:bg-orange-600 transition disabled:opacity-50"
              >
                {submitting ? 'Envoi...' : 'Confirmer'}
              </button>
              <button
                type="button"
                onClick={() => setShowReservationForm(false)}
                className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs tracking-[0.1em] uppercase font-semibold py-3 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>

      <h2 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-6">Le Menu</h2>

      {(!restaurant.dishes || restaurant.dishes.length === 0) ? (
        <p className="text-gray-500 dark:text-gray-400 mb-12">Aucun plat disponible pour l'instant.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {restaurant.dishes.map((dish) => (
            <div key={dish.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md overflow-hidden flex border border-orange-100 dark:border-gray-700">
              <img src={dish.image} alt={dish.name} className="w-32 h-32 object-cover" />
              <div className="p-4 flex flex-col justify-center flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{dish.name}</h3>
                <p className="text-orange-500 font-medium mt-1 mb-3">{dish.price} FCFA</p>
                <button
                  onClick={() => handleAddToCart(dish)}
                  className="flex items-center gap-2 bg-orange-500 text-white text-xs tracking-[0.05em] uppercase px-3 py-2 hover:bg-orange-600 transition w-fit"
                >
                  <FaShoppingCart /> Ajouter
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-6">Avis clients</h2>

      {canReview && (
        <form onSubmit={handleReviewSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-6 mb-8 space-y-4 border border-orange-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100">Laisser un avis</h3>

          {reviewError && (
            <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-sm">
              {reviewError}
            </div>
          )}

          <div className="flex gap-1 text-2xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="text-orange-500"
              >
                {star <= (hoverRating || reviewForm.rating) ? <FaStar /> : <FaRegStar />}
              </button>
            ))}
          </div>

          <textarea
            value={reviewForm.comment}
            onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
            rows={3}
            placeholder="Partagez votre expérience..."
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <button
            type="submit"
            className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3 hover:bg-orange-600 transition"
          >
            Publier l'avis
          </button>
        </form>
      )}

      {reviewSuccess && (
        <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-3 rounded-sm mb-8">
          <FaCheckCircle /> Merci pour votre avis !
        </div>
      )}

      {hasReviewed && !reviewSuccess && (
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">Vous avez déjà laissé un avis pour ce restaurant.</p>
      )}

      {reviews.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Aucun avis pour l'instant.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-5 border border-orange-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800 dark:text-gray-100">{review.client_name}</span>
                <div className="flex text-orange-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>
                      {star <= review.rating ? <FaStar /> : <FaRegStar />}
                    </span>
                  ))}
                </div>
              </div>
              {review.comment && <p className="text-gray-600 dark:text-gray-300 text-sm">{review.comment}</p>}
              <p className="text-gray-400 text-xs mt-2">
                {new Date(review.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RestaurantDetail;