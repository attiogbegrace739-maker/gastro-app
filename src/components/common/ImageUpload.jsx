import { useState } from 'react';
import { FaImage, FaSpinner } from 'react-icons/fa';
import { uploadImage } from '../../services/uploadService';

function ImageUpload({ value, onChange, error }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadError('');
    setUploading(true);

    try {
      const token = localStorage.getItem('token');
      const data = await uploadImage(file, token);
      onChange(data.url);
    } catch (err) {
      setUploadError(err.response?.data?.error || "Erreur lors de l'envoi de l'image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
        <FaImage /> Image
      </label>

      <div className="flex items-center gap-4">
        {value ? (
          <img
            src={value}
            alt="Aperçu"
            className="w-24 h-24 object-cover rounded-sm border border-gray-300 dark:border-gray-600"
          />
        ) : (
          <div className="w-24 h-24 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-sm border border-dashed border-gray-300 dark:border-gray-600">
            <FaImage className="text-gray-400 text-xl" />
          </div>
        )}

        <div className="flex-1">
          <label className="inline-block cursor-pointer bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs tracking-[0.1em] uppercase px-4 py-2.5 hover:bg-gray-200 dark:hover:bg-gray-600 transition">
            {uploading ? (
              <span className="flex items-center gap-2">
                <FaSpinner className="animate-spin" /> Envoi...
              </span>
            ) : (
              'Choisir une image'
            )}
            <input
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/gif, image/webp"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>
          <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF ou WEBP — 5 Mo max</p>
        </div>
      </div>

      {uploadError && <p className="text-red-500 text-sm mt-2">{uploadError}</p>}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default ImageUpload;