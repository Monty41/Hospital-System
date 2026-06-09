import { useState, useEffect } from 'react';
import API from '../api/axios';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({ name: '', description: '', headDoctor: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await API.get('/departments');
      setDepartments(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (dept = null) => {
    if (dept) {
      setEditingDept(dept);
      setFormData({ name: dept.name || '', description: dept.description || '', headDoctor: dept.headDoctor?._id || '' });
    } else {
      setEditingDept(null);
      setFormData({ name: '', description: '', headDoctor: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDept) {
        await API.put(`/departments/${editingDept._id}`, formData);
        setToast({ message: 'Department updated!', type: 'success' });
      } else {
        await API.post('/departments', formData);
        setToast({ message: 'Department created!', type: 'success' });
      }
      setIsModalOpen(false);
      fetchDepartments();
    } catch (error) {
      setToast({ message: 'Failed!', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try {
      await API.delete(`/departments/${id}`);
      setToast({ message: 'Deleted!', type: 'success' });
      fetchDepartments();
    } catch (error) {
      setToast({ message: 'Failed!', type: 'error' });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">🏢 Departments</h1>
        <button onClick={() => handleOpenModal()} className="btn-gradient text-white px-6 py-3 rounded-xl font-medium">
          + Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <div key={dept._id} className="bg-white rounded-2xl card-shadow p-6 hover:shadow-lg transition-all">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{dept.name}</h3>
            <p className="text-gray-600 mb-4">{dept.description || 'No description'}</p>
            <div className="space-y-2 text-sm">
              <p><strong>Head Doctor:</strong> {dept.headDoctor?.name || 'Not assigned'}</p>
              <p><strong>Doctors:</strong> {dept.doctorCount || 0}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleOpenModal(dept)} className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg">Edit</button>
              <button onClick={() => handleDelete(dept._id)} className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {departments.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No departments found</p>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingDept ? 'Edit Department' : 'Add Department'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Department Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border rounded-xl"
              placeholder="e.g., Cardiology"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-3 border rounded-xl"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 btn-gradient text-white py-3 rounded-xl">
              {editingDept ? 'Update' : 'Create'}
            </button>
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-200 py-3 rounded-xl">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Departments;
