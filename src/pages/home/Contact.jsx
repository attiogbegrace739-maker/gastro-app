import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Le nom est requis";
    if (!formData.email) newErrors.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";
    if (!formData.message) newErrors.message = "Le message est requis";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Ici on connectera plus tard un vrai envoi (email ou route Flask dédiée)
      console.log('Message envoyé :', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <p className="text-xs tracking-[0.2em] uppercase text-orange-500 mb-2 text-center">GastroApp</p>
      <h1 className="text-4xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-3 text-center">
        Contactez-nous
      </h1>
      <p className="text-gray-600 dark:text-gray-400 text-center max-w-lg mx-auto mb-12">
        Une question, une suggestion, ou besoin d'aide ? Notre équipe vous répond
        avec plaisir.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-1 space-y-8">
          <div>
            <div className="flex items-center gap-3 text-orange-500 mb-2">
              <FaEnvelope />
              <h3 className="text-xs tracking-[0.15em] uppercase">Email</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-sm">contact@gastroapp.tg</p>
          </div>

          <div>
            <div className="flex items-center gap-3 text-orange-500 mb-2">
              <FaPhone />
              <h3 className="text-xs tracking-[0.15em] uppercase">Téléphone</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-sm">+228 90 00 00 00</p>
          </div>

          <div>
            <div className="flex items-center gap-3 text-orange-500 mb-2">
              <FaMapMarkerAlt />
              <h3 className="text-xs tracking-[0.15em] uppercase">Adresse</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-sm">Lomé, Togo</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 bg-white dark:bg-gray-800 shadow-md rounded-sm p-8 space-y-5 border border-orange-100 dark:border-gray-700"
        >
          {success && (
            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-3 rounded-sm">
              <FaCheckCircle /> Votre message a bien été envoyé, merci !
            </div>
          )}

          <div>
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Nom</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Votre nom"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="vous@exemple.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1 block">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Votre message..."
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="bg-orange-500 text-white text-xs tracking-[0.1em] uppercase font-semibold px-8 py-3.5 hover:bg-orange-600 transition"
          >
            Envoyer le message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;