import { Link } from 'react-router-dom';
import { FaUtensils, FaMotorcycle, FaHeart, FaStar } from 'react-icons/fa';

function About() {
  return (
    <div>
      <div className="relative h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <p className="text-orange-400 text-xs tracking-[0.3em] uppercase mb-4">À propos</p>
          <h1 className="text-4xl italic font-['Playfair_Display',serif] text-[#F5EFE4]">
            Notre histoire
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          GastroApp est née d'une conviction simple : la gastronomie mérite une
          plateforme à la hauteur de son exigence. Nous connectons les meilleurs
          restaurants à des clients en quête d'expériences culinaires authentiques,
          qu'il s'agisse d'une commande à domicile ou d'une réservation pour une
          soirée exceptionnelle.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-16">
          De la découverte d'une nouvelle adresse à la livraison à votre porte,
          chaque étape est pensée pour être fluide, élégante et digne de confiance —
          pour les clients comme pour les restaurateurs qui nous font confiance.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <FaUtensils className="text-orange-500 text-2xl mx-auto mb-4" />
            <h3 className="text-xs tracking-[0.15em] uppercase text-gray-800 dark:text-gray-100 mb-2">
              Sélection exigeante
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Chaque restaurant partenaire est choisi pour la qualité de son expérience.
            </p>
          </div>

          <div className="text-center">
            <FaMotorcycle className="text-orange-500 text-2xl mx-auto mb-4" />
            <h3 className="text-xs tracking-[0.15em] uppercase text-gray-800 dark:text-gray-100 mb-2">
              Livraison soignée
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Un réseau de livreurs dédiés pour que chaque plat arrive à son meilleur.
            </p>
          </div>

          <div className="text-center">
            <FaHeart className="text-orange-500 text-2xl mx-auto mb-4" />
            <h3 className="text-xs tracking-[0.15em] uppercase text-gray-800 dark:text-gray-100 mb-2">
              Confiance mutuelle
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Des avis authentiques et une relation transparente entre tous.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-10 text-center border border-orange-100 dark:border-gray-700">
          <FaStar className="text-orange-500 text-2xl mx-auto mb-4" />
          <h2 className="text-2xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-3">
            Envie de nous rejoindre ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Découvrez nos restaurants partenaires ou inscrivez votre établissement
            dès aujourd'hui.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/restaurants"
              className="bg-orange-500 text-white text-xs tracking-[0.15em] uppercase font-semibold px-8 py-3.5 hover:bg-orange-600 transition"
            >
              Voir les restaurants
            </Link>
            <Link
              to="/register"
              className="border border-orange-500 text-orange-600 dark:text-orange-400 text-xs tracking-[0.15em] uppercase px-8 py-3.5 hover:bg-orange-500 hover:text-white transition"
            >
              Devenir partenaire
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;