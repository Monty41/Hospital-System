import { useState, useEffect } from 'react';
import API from '../api/axios';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import Toast from '../components/Toast';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', specialization: '', phone: ''
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await API.get('/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (doctor = null) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setFormData({
        name: doctor.name || '',
        email: doctor.email || '',
        password: '',
        specialization: doctor.specialization || '',
        phone: doctor.phone || '',
      });
    } else {
      setEditingDoctor(null);
      setFormData({ name: '', email: '', password: '', specialization: '', phone: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingDoctor) {
        await API.put(`/doctors/${editingDoctor._id}`, formData);
        setToast({ message: 'Doctor updated successfully!', type: 'success' });
      } else {
        await API.post('/doctors', formData);
        setToast({ message: 'Doctor created successfully!', type: 'success' });
      }
      setIsModalOpen(false);
      fetchDoctors();
    } catch (error) {
      setToast({ message: error.response?.data?.message || 'Operation failed!', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return;
    
    try {
      await API.delete(`/doctors/${id}`);
      setToast({ message: 'Doctor deleted successfully!', type: 'success' });
      fetchDoctors();
    } catch (error) {
      setToast({ message: 'Delete failed!', type: 'error' });
    }
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialization?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">👨‍⚕️ Doctors Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="btn-gradient text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
        >
          + Add New Doctor
        </button>
      </div>

      <input
        type="text"
        placeholder="🔍 Search by name or specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor._id} className="bg-white rounded-2xl card-shadow p-6 hover:shadow-lg transition-all animate-fade-in">
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
                {doctor.name.charAt(0)}
              </div>
              <Badge variant={doctor.status === 'active' ? 'success' : 'danger'}>
                {doctor.status}
              </Badge>
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">{doctor.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{doctor.specialization}</p>
            
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-600">📞 {doctor.phone || 'N/A'}</p>
              <p className="text-sm text-gray-600">✉️ {doctor.email}</p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => handleOpenModal(doctor)}
                className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium hover:bg-blue-100 transition-all"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(doctor._id)}
                className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-medium hover:bg-red-100 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-4xl mb-4">📭</p>
          <p>No doctors found</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          {!editingDoctor && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Specialization *</label>
            <input
              type="text"
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary"
              placeholder="e.g., Cardiologist, Neurologist"
              required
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
          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 btn-gradient text-white py-3 rounded-xl font-medium hover:shadow-lg">
              {editingDoctor ? 'Update Doctor' : 'Create Doctor'}
            </button>
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-medium">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Doctors;
