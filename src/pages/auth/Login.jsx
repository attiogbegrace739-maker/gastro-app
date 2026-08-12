import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/authService';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";

    if (!formData.password) newErrors.password = "Le mot de passe est requis";
    else if (formData.password.length < 6) newErrors.password = "6 caractères minimum";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const data = await loginUser(formData);
        localStorage.setItem('token', data.token);
        login(data.user);
        navigate('/');
      } catch (error) {
        setErrors({
          general: error.response?.data?.error || 'Erreur de connexion au serveur',
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/80 via-[#0E0B09]/70 to-[#0E0B09]/90" />

      <div className="relative z-10 w-full max-w-md">
        <p className="text-[#C7A059] text-xs tracking-[0.3em] uppercase text-center mb-3">
          GastroApp
        </p>
        <h1 className="text-3xl italic font-['Playfair_Display',serif] text-[#F5EFE4] text-center mb-8">
          Bon retour parmi nous
        </h1>

        <form onSubmit={handleSubmit} className="bg-[#1A1512]/80 backdrop-blur-sm border border-[#2A231C] p-8 space-y-5">
          {errors.general && (
            <div className="bg-red-900/30 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-sm">
              {errors.general}
            </div>
          )}

          <div>
            <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent border border-[#3A322A] text-[#F5EFE4] rounded-sm px-4 py-3 focus:outline-none focus:border-[#C7A059] transition"
              placeholder="vous@exemple.com"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
              <FaLock /> Mot de passe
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

          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-[#C7A059] hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C7A059] text-[#0E0B09] text-xs tracking-[0.15em] uppercase font-semibold py-3.5 hover:bg-[#E4C77E] transition disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <p className="text-center text-sm text-[#9A8F7C]">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-[#C7A059] hover:underline font-medium">
              Inscrivez-vous
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;