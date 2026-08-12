import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="relative min-h-[calc(100vh-73px)] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/70 via-[#0E0B09]/60 to-[#0E0B09]/90" />

      <div className="relative z-10 text-center px-6 max-w-2xl">
        <p className="text-[#C7A059] text-xs tracking-[0.3em] uppercase mb-5">
          GastroApp
        </p>
        <h1 className="font-['Playfair_Display',serif] italic text-4xl sm:text-6xl text-[#F5EFE4] mb-6 leading-tight">
          L'Excellence à votre table
        </h1>
        <p className="text-[#D8CDBC] text-sm sm:text-base mb-10 max-w-md mx-auto">
          Une expérience gastronomique immersive où la précision rencontre l'art,
          dans une ambiance intimiste et feutrée.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/restaurants"
            className="bg-[#C7A059] text-[#0E0B09] text-xs tracking-[0.15em] uppercase font-semibold px-8 py-3.5 hover:bg-[#E4C77E] transition"
          >
            Réserver une table
          </Link>
          <Link
            to="/menus"
            className="border border-[#D8CDBC]/50 text-[#F5EFE4] text-xs tracking-[0.15em] uppercase px-8 py-3.5 hover:border-[#C7A059] hover:text-[#C7A059] transition"
          >
            Découvrir le menu
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;