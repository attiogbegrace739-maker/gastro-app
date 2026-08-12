import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaEnvelopeOpenText, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { verifyEmail } from '../../services/authService';

function EmailVerification() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [status, setStatus] = useState(token ? 'checking' : 'waiting');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;

    const confirm = async () => {
      try {
        await verifyEmail(token);
        setStatus('success');
      } catch (err) {
        setError(err.response?.data?.error || 'Erreur lors de la vérification');
        setStatus('error');
      }
    };

    confirm();
  }, [token]);

  return (
    <div className="max-w-md mx-auto px-6 py-16 text-center">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-8 border border-orange-100 dark:border-gray-700">
        {status === 'waiting' && (
          <div className="space-y-4">
            <FaEnvelopeOpenText className="text-orange-500 text-5xl mx-auto" />
            <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">
              Vérifiez votre email
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Nous avons envoyé un lien de vérification à votre adresse e-mail.
              Cliquez sur ce lien pour activer votre compte.
            </p>
          </div>
        )}

        {status === 'checking' && (
          <p className="text-gray-500 dark:text-gray-400">Vérification en cours...</p>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <FaCheckCircle className="text-green-500 text-5xl mx-auto" />
            <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">
              Email vérifié !
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Votre compte a été activé avec succès.
            </p>
            <Link
              to="/login"
              className="inline-block bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-6 py-3.5 hover:bg-orange-600 transition mt-4"
            >
              Se connecter
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <FaTimesCircle className="text-red-500 text-5xl mx-auto" />
            <h1 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100">
              Lien invalide
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{error}</p>
            <Link to="/login" className="text-orange-500 hover:underline mt-4 inline-block">
              Retour à la connexion
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmailVerification;