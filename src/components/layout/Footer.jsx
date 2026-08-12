import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaUtensils } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-[#0E0B09] text-[#D8CDBC] px-6 py-14 mt-auto border-t border-[#2A231C]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-['Playfair_Display',serif] italic text-[#C7A059] mb-4">
            <FaUtensils className="text-lg" />
            Gastro<span className="text-[#F5EFE4] not-italic">App</span>
          </h3>
          <p className="text-sm text-[#9A8F7C] leading-relaxed max-w-xs">
            Une sélection d'adresses d'exception, pour des expériences culinaires
            qui marquent les esprits.
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-[#C7A059] mb-5">Explorer</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-[#C7A059] transition">Accueil</Link></li>
            <li><Link to="/restaurants" className="hover:text-[#C7A059] transition">Restaurants</Link></li>
            <li><Link to="/contact" className="hover:text-[#C7A059] transition">Contact</Link></li>
            <li><Link to="/about" className="hover:text-[#C7A059] transition">À propos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-[#C7A059] mb-5">Suivez-nous</h4>
          <div className="flex gap-5 text-lg">
            <a href="#" className="hover:text-[#C7A059] transition"><FaFacebook /></a>
            <a href="#" className="hover:text-[#C7A059] transition"><FaInstagram /></a>
            <a href="#" className="hover:text-[#C7A059] transition"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs tracking-wide text-[#6B5F4F] mt-12 border-t border-[#2A231C] pt-6">
        © {new Date().getFullYear()} GastroApp — Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;