import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { forgotPassword } from '../../services/authService';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("L'email est requis");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email invalide');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await forgotPassword(email);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/80 via-[#0E0B09]/70 to-[#0E0B09]/90" />

      <div className="relative z-10 w-full max-w-md">
        <p className="text-[#C7A059] text-xs tracking-[0.3em] uppercase text-center mb-3">
          GastroApp
        </p>
        <h1 className="text-3xl italic font-['Playfair_Display',serif] text-[#F5EFE4] text-center mb-8">
          Mot de passe oublié
        </h1>

        <div className="bg-[#1A1512]/80 backdrop-blur-sm border border-[#2A231C] p-8">
          {submitted ? (
            <div className="text-center space-y-4">
              <FaCheckCircle className="text-green-400 text-5xl mx-auto" />
              <p className="text-[#D8CDBC]">
                Si un compte existe avec l'adresse <strong className="text-[#F5EFE4]">{email}</strong>,
                un email de réinitialisation a été envoyé.
              </p>
              <Link to="/login" className="text-[#C7A059] hover:underline font-medium block mt-4">
                Retour à la connexion
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-[#9A8F7C] text-sm">
                Entrez votre email, nous vous enverrons un lien pour réinitialiser votre mot de passe.
              </p>

              <div>
                <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
                  <FaEnvelope /> Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#3A322A] text-[#F5EFE4] rounded-sm px-4 py-3 focus:outline-none focus:border-[#C7A059] transition"
                  placeholder="vous@exemple.com"
                />
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C7A059] text-[#0E0B09] text-xs tracking-[0.15em] uppercase font-semibold py-3.5 hover:bg-[#E4C77E] transition disabled:opacity-50"
              >
                {loading ? 'Envoi...' : 'Envoyer le lien'}
              </button>

              <p className="text-center text-sm text-[#9A8F7C]">
                <Link to="/login" className="text-[#C7A059] hover:underline font-medium">
                  Retour à la connexion
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;