import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUtensils, FaUser, FaSignOutAlt, FaShoppingCart, FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const accountLink =
    user?.role === 'restaurateur' ? '/restaurateur'
    : user?.role === 'livreur' ? '/livreur'
    : user?.role === 'admin' ? '/admin'
    : '/dashboard';

  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/restaurants', label: 'Restaurants' },
    { to: '/menus', label: 'Menus' },
    { to: '/contact', label: 'Contact' },
    { to: '/about', label: 'À propos' },
  ];

  return (
    <nav className="bg-[#0E0B09] px-4 sm:px-8 py-4 relative z-50 border-b border-[#2A231C]">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-['Playfair_Display',serif] italic text-[#C7A059]"
          onClick={() => setMenuOpen(false)}
        >
          <FaUtensils className="text-xl" />
          Gastro<span className="text-[#F5EFE4] not-italic">App</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs tracking-[0.15em] uppercase text-[#D8CDBC] hover:text-[#C7A059] transition"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <button
            onClick={toggleTheme}
            className="text-[#D8CDBC] hover:text-[#C7A059] transition"
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          {user?.role !== 'restaurateur' && user?.role !== 'livreur' && user?.role !== 'admin' && (
            <Link to="/cart" className="relative text-[#D8CDBC] hover:text-[#C7A059] transition">
              <FaShoppingCart className="text-lg" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C7A059] text-[#0E0B09] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          )}

          {isAuthenticated ? (
            <>
              <Link
                to={accountLink}
                className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-[#D8CDBC] hover:text-[#C7A059] transition"
              >
                <FaUser className="text-[#C7A059]" />
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-[#D8CDBC] hover:text-red-400 transition"
                title="Déconnexion"
              >
                <FaSignOutAlt />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-xs tracking-[0.1em] uppercase text-[#D8CDBC] hover:text-[#C7A059] transition">
                Connexion
              </Link>
              <Link
                to="/register"
                className="bg-orange-500 text-white text-xs tracking-[0.15em] uppercase px-5 py-2.5 hover:bg-orange-600 transition"
              >
                Inscription
              </Link>
            </>
          )}

          <Link
            to="/restaurants"
            className="border border-[#C7A059] text-[#C7A059] text-xs tracking-[0.15em] uppercase px-5 py-2.5 hover:bg-[#C7A059] hover:text-[#0E0B09] transition"
          >
            Réserver
          </Link>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          {user?.role !== 'restaurateur' && user?.role !== 'livreur' && user?.role !== 'admin' && (
            <Link to="/cart" className="relative text-[#D8CDBC]" onClick={() => setMenuOpen(false)}>
              <FaShoppingCart className="text-lg" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C7A059] text-[#0E0B09] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#D8CDBC] text-2xl">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-5 pb-2 border-t border-[#2A231C] pt-5 flex flex-col gap-4">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase"
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
            {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
          </button>

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[#D8CDBC] hover:text-[#C7A059] text-xs tracking-[0.15em] uppercase"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="border-t border-[#2A231C] pt-4 flex flex-col gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  to={accountLink}
                  className="flex items-center gap-2 text-[#D8CDBC] text-xs tracking-[0.1em] uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaUser className="text-[#C7A059]" /> {user.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-[#D8CDBC] hover:text-red-400 text-xs tracking-[0.1em] uppercase text-left"
                >
                  <FaSignOutAlt /> Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[#D8CDBC] text-xs tracking-[0.1em] uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-orange-500 text-white text-xs tracking-[0.15em] uppercase px-5 py-2.5 text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Inscription
                </Link>
              </>
            )}

            <Link
              to="/restaurants"
              className="border border-[#C7A059] text-[#C7A059] text-xs tracking-[0.15em] uppercase px-5 py-2.5 text-center"
              onClick={() => setMenuOpen(false)}
            >
              Réserver
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;