import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

function Settings() {
  const [commission, setCommission] = useState(10);
  const [deliveryFee, setDeliveryFee] = useState(1000);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Paramètres enregistrés :', { commission, deliveryFee, maintenanceMode });
    setSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Paramètres de la plateforme</h1>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-sm p-8 space-y-6 border border-orange-100 dark:border-gray-700">
        {success && (
          <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-3 rounded-sm">
            <FaCheckCircle />
            Paramètres enregistrés avec succès !
          </div>
        )}

        <div>
          <label className="text-gray-700 dark:text-gray-300 font-medium mb-2 block">
            Commission plateforme (%)
          </label>
          <input
            type="number"
            value={commission}
            onChange={(e) => { setCommission(e.target.value); setSuccess(false); }}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <div>
          <label className="text-gray-700 dark:text-gray-300 font-medium mb-2 block">
            Frais de livraison par défaut (FCFA)
          </label>
          <input
            type="number"
            value={deliveryFee}
            onChange={(e) => { setDeliveryFee(e.target.value); setSuccess(false); }}
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={maintenanceMode}
            onChange={(e) => { setMaintenanceMode(e.target.checked); setSuccess(false); }}
            className="w-5 h-5 accent-orange-500"
          />
          <span className="text-gray-700 dark:text-gray-300 font-medium">Activer le mode maintenance</span>
        </label>

        <button
          type="submit"
          className="w-full bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold py-3.5 hover:bg-orange-600 transition"
        >
          Enregistrer les paramètres
        </button>
      </form>
    </div>
  );
}

export default Settings;