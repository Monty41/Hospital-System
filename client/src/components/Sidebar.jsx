import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '🏠', roles: ['admin', 'doctor', 'receptionist'] },
    { path: '/patients', label: 'Patients', icon: '👥', roles: ['admin', 'receptionist'] },
    { path: '/doctors', label: 'Doctors', icon: '👨‍⚕️', roles: ['admin'] },
    { path: '/appointments', label: 'Appointments', icon: '📅', roles: ['admin', 'doctor', 'receptionist'] },
    { path: '/prescriptions', label: 'Prescriptions', icon: '💊', roles: ['admin', 'doctor'] },
    { path: '/departments', label: 'Departments', icon: '🏢', roles: ['admin'] },
    { path: '/profile', label: 'Profile', icon: '👤', roles: ['admin', 'doctor', 'receptionist'] },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <div
      className={`bg-sidebar h-screen transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      } hidden md:block`}
    >
      {/* Logo Section */}
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <span className="text-3xl">🏥</span>
            <h1 className="text-xl font-bold text-white">MediCare Pro</h1>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1">
              <p className="text-white font-medium text-sm">{user?.name}</p>
              <p className="text-sidebarText text-xs capitalize">{user?.role}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4">
        {filteredMenu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 transition-all ${
                isActive
                  ? 'bg-sidebarActive text-white border-r-4 border-white'
                  : 'text-sidebarText hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 text-sidebarText hover:text-danger transition-colors ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <span className="text-xl">🚪</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
