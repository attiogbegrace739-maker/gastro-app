import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaUtensils, FaMotorcycle } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { registerUser } from '../../services/authService';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'client',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (role) => {
    setFormData({ ...formData, role });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Le nom est requis";

    if (!formData.email) newErrors.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";

    if (!formData.password) newErrors.password = "Le mot de passe est requis";
    else if (formData.password.length < 6) newErrors.password = "6 caractères minimum";

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const data = await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });
        localStorage.setItem('token', data.token);
        login(data.user);
        navigate('/');
      } catch (error) {
        setErrors({
          general: error.response?.data?.error || "Erreur lors de l'inscription",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const roles = [
    { value: 'client', label: 'Client', icon: FaUser },
    { value: 'restaurateur', label: 'Restaurateur', icon: FaUtensils },
    { value: 'livreur', label: 'Livreur', icon: FaMotorcycle },
  ];

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/80 via-[#0E0B09]/70 to-[#0E0B09]/90" />

      <div className="relative z-10 w-full max-w-md">
        <p className="text-[#C7A059] text-xs tracking-[0.3em] uppercase text-center mb-3">
          GastroApp
        </p>
        <h1 className="text-3xl italic font-['Playfair_Display',serif] text-[#F5EFE4] text-center mb-8">
          Rejoignez-nous
        </h1>

        <form onSubmit={handleSubmit} className="bg-[#1A1512]/80 backdrop-blur-sm border border-[#2A231C] p-8 space-y-5">
          {errors.general && (
            <div className="bg-red-900/30 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-sm">
              {errors.general}
            </div>
          )}

          <div>
            <label className="text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2 block">
              Je m'inscris en tant que
            </label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleRoleSelect(value)}
                  className={`flex flex-col items-center gap-2 p-3 border transition ${
                    formData.role === value
                      ? 'border-[#C7A059] bg-[#C7A059]/10 text-[#C7A059]'
                      : 'border-[#3A322A] text-[#9A8F7C] hover:border-[#5A4F3F]'
                  }`}
                >
                  <Icon />
                  <span className="text-xs">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase mb-2">
              <FaUser /> Nom complet
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-transparent border border-[#3A322A] text-[#F5EFE4] rounded-sm px-4 py-3 focus:outline-none focus:border-[#C7A059] transition"
              placeholder="Votre nom"
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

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
            {loading ? 'Inscription...' : "S'inscrire"}
          </button>

          <p className="text-center text-sm text-[#9A8F7C]">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-[#C7A059] hover:underline font-medium">
              Connectez-vous
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;