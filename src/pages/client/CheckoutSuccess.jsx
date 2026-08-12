import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { verifyPaymentSession } from '../../services/paymentService';
import { useCart } from '../../context/CartContext';

function CheckoutSuccess() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('checking');
  const { clearCart } = useCart();

  useEffect(() => {
    const confirmPayment = async () => {
      const sessionId = searchParams.get('session_id');
      const token = localStorage.getItem('token');

      if (!sessionId) {
        setStatus('error');
        return;
      }

      try {
        const result = await verifyPaymentSession(sessionId, token);

        if (result.paid) {
          clearCart();
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch (err) {
        setStatus('error');
      }
    };

    confirmPayment();
  }, [searchParams, clearCart]);

  if (status === 'checking') {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400">Vérification du paiement...</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <FaTimesCircle className="text-red-500 text-6xl mx-auto mb-4" />
        <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
          Paiement non confirmé
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Une erreur est survenue. Votre carte n'a pas été débitée.
        </p>
        <Link
          to="/cart"
          className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-orange-600 transition inline-block"
        >
          Retour au panier
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-6 py-20 text-center">
      <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
      <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-2">
        Paiement confirmé !
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Votre commande a été enregistrée et sera livrée à l'adresse indiquée.
      </p>
      <div className="flex gap-3 justify-center">
        <Link
          to="/orders"
          className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-orange-600 transition inline-block"
        >
          Voir mes commandes
        </Link>
        <Link
          to="/dashboard"
          className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-block"
        >
          Tableau de bord
        </Link>
      </div>
    </div>
  );
}

export default CheckoutSuccess;