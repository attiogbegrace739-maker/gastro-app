import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaTrash, FaUserShield, FaUtensils, FaMotorcycle, FaUser } from 'react-icons/fa';
import { getAllUsers, toggleUserStatus, deleteUser } from '../../services/userService';
import Pagination from '../../components/common/Pagination';
const roleIcons = {
  client: FaUser,
  restaurateur: FaUtensils,
  livreur: FaMotorcycle,
  admin: FaUserShield,
};

const roleLabels = {
  client: 'Client',
  restaurateur: 'Restaurateur',
  livreur: 'Livreur',
  admin: 'Admin',
};

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
const ITEMS_PER_PAGE = 10;
  const token = localStorage.getItem('token');

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers(token);
      setUsers(data);
    } catch (err) {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 'Actif' ? 'Suspendu' : 'Actif';
    try {
      await toggleUserStatus(user.id, newStatus, token);
      fetchUsers();
    } catch (err) {
      fetchUsers();
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id, token);
      fetchUsers();
    } catch (err) {
      fetchUsers();
    }
  };
  const totalPages = Math.ceil(users.length / ITEMS_PER_PAGE);
  const paginatedUsers = users.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if (loading) {
    return <p className="text-center py-20 text-gray-500 dark:text-gray-400">Chargement...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/admin" className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-orange-500 mb-8 transition">
        <FaArrowLeft /> Retour au tableau de bord
      </Link>

      <h1 className="text-3xl italic font-['Playfair_Display',serif] text-gray-800 dark:text-gray-100 mb-8">Gestion des utilisateurs</h1>

      <div className="space-y-3">
        {paginatedUsers.map((u) => {
          const Icon = roleIcons[u.role] || FaUser;
          return (
            <div key={u.id} className="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 flex items-center gap-4 border border-orange-100 dark:border-gray-700">
              <div className="bg-orange-50 dark:bg-orange-900/30 text-orange-500 rounded-full p-3">
                <Icon />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{u.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{u.email}</p>
              </div>

              <span className="text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {roleLabels[u.role] || u.role}
              </span>

              <button
                onClick={() => handleToggleStatus(u)}
                className={`text-xs tracking-[0.1em] uppercase font-semibold px-3 py-1 rounded-full transition ${
                  u.status === 'Actif'
                    ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50'
                    : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50'
                }`}
              >
                {u.status}
              </button>

              <button
                onClick={() => handleDelete(u.id)}
                className="text-gray-400 hover:text-red-500 p-2"
              >
                <FaTrash />
              </button>
            </div>
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default ManageUsers;