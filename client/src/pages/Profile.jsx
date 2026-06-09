import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import Toast from '../components/Toast';

const Profile = () => {
  const { user } = useAuth();
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      // Note: You'll need to create this endpoint in backend
      setToast({ message: 'Profile update not implemented yet', type: 'info' });
    } catch (error) {
      setToast({ message: 'Failed to update', type: 'error' });
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      setToast({ message: 'Passwords do not match!', type: 'error' });
      return;
    }
    try {
      // Note: You'll need to create this endpoint in backend
      setToast({ message: 'Password change not implemented yet', type: 'info' });
    } catch (error) {
      setToast({ message: 'Failed to change password', type: 'error' });
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Profile Card */}
      <div className="bg-white rounded-2xl card-shadow p-8">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
            <p className="text-gray-600 capitalize">{user?.role}</p>
            {user?.specialization && <p className="text-sm text-gray-500">{user?.specialization}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl text-gray-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <button
          onClick={handleUpdateProfile}
          className="mt-6 btn-gradient text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg"
        >
          Update Profile
        </button>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-2xl card-shadow p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">🔒 Change Password</h3>
        
        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
            <input
              type="password"
              value={formData.currentPassword}
              onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
              <input
                type="password"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn-gradient text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
