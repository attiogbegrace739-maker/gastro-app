import { useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { FaLock, FaCheckCircle } from 'react-icons/fa';
import { resetPassword } from '../../services/authService';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.password) newErrors.password = 'Le mot de passe est requis';
    else if (formData.password.length < 6) newErrors.password = '6 caractères minimum';

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        await resetPassword(token, formData.password);
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2500);
      } catch (err) {
        setErrors({ general: err.response?.data?.error || 'Une erreur est survenue' });
      } finally {
        setLoading(false);
      }
    }
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Lien invalide ou incomplet.</p>
        <Link to="/forgot-password" className="text-orange-500 hover:underline">
          Demander un nouveau lien
        </Link>
      </div>
    );
  }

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
          Nouveau mot de passe
        </h1>

        <div className="bg-[#1A1512]/80 backdrop-blur-sm border border-[#2A231C] p-8">
          {success ? (
            <div className="text-center space-y-4">
              <FaCheckCircle className="text-green-400 text-5xl mx-auto" />
              <p className="text-[#D8CDBC]">
                Votre mot de passe a été réinitialisé avec succès. Redirection...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errors.general && (
                <div className="bg-red-900/30 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-sm">
                  {errors.general}
                </div>
              )}

              <div>
                <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
                  <FaLock /> Nouveau mot de passe
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#3A322A] text-[#F5EFE4] rounded-sm px-4 py-3 focus:outline-none focus:border-[#C7A059] transition"
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
                  <FaLock /> Confirmer le mot de passe
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-[#3A322A] text-[#F5EFE4] rounded-sm px-4 py-3 focus:outline-none focus:border-[#C7A059] transition"
                  placeholder="••••••••"
                />
                {errors.confirmPassword && (
                  <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C7A059] text-[#0E0B09] text-xs tracking-[0.15em] uppercase font-semibold py-3.5 hover:bg-[#E4C77E] transition disabled:opacity-50"
              >
                {loading ? 'Enregistrement...' : 'Réinitialiser le mot de passe'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;