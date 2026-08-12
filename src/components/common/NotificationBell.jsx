import { useState, useEffect, useRef } from 'react';
import { FaBell, FaCheckDouble } from 'react-icons/fa';
import { getMyNotifications, markAsRead, markAllAsRead } from '../../services/notificationService';

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const token = localStorage.getItem('token');

  const fetchNotifications = async () => {
    try {
      const data = await getMyNotifications(token);
      setNotifications(data);
    } catch (err) {
      setNotifications([]);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000); // rafraîchit toutes les 15s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const handleToggle = () => {
    setOpen(!open);
  };

  const handleMarkOne = async (id) => {
    try {
      await markAsRead(id, token);
      fetchNotifications();
    } catch (err) {
      // silencieux
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllAsRead(token);
      fetchNotifications();
    } catch (err) {
      // silencieux
    }
  };

  const timeAgo = (dateString) => {
    const diff = Math.floor((new Date() - new Date(dateString)) / 1000);
    if (diff < 60) return "à l'instant";
    if (diff < 3600) return `il y a ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `il y a ${Math.floor(diff / 3600)} h`;
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={handleToggle} className="relative text-gray-700 hover:text-orange-500">
        <FaBell className="text-xl" />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="font-bold text-gray-800 text-sm">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAll}
                className="flex items-center gap-1 text-xs text-orange-500 hover:underline"
              >
                <FaCheckDouble /> Tout marquer lu
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-8">Aucune notification.</p>
          ) : (
            <div className="divide-y divide-gray-50">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleMarkOne(n.id)}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition ${
                    !n.is_read ? 'bg-orange-50/50' : ''
                  }`}
                >
                  <p className={`text-sm ${!n.is_read ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                    {n.message}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{timeAgo(n.created_at)}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;