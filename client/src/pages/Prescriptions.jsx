import { useState, useEffect } from 'react';
import API from '../api/axios';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  
  const [formData, setFormData] = useState({
    appointmentId: '', patientId: '', diagnosis: '', notes: '',
    medicines: [{ name: '', dosage: '', duration: '', instructions: '' }]
  });

  useEffect(() => {
    fetchPrescriptions();
    fetchPatients();
    fetchAppointments();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await API.get('/prescriptions');
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    const response = await API.get('/patients');
    setPatients(response.data);
  };

  const fetchAppointments = async () => {
    const response = await API.get('/appointments');
    setAppointments(response.data.filter(apt => apt.status === 'completed'));
  };

  const addMedicineRow = () => {
    setFormData({
      ...formData,
      medicines: [...formData.medicines, { name: '', dosage: '', duration: '', instructions: '' }]
    });
  };

  const removeMedicineRow = (index) => {
    setFormData({
      ...formData,
      medicines: formData.medicines.filter((_, i) => i !== index)
    });
  };

  const updateMedicine = (index, field, value) => {
    const updated = formData.medicines.map((med, i) => 
      i === index ? { ...med, [field]: value } : med
    );
    setFormData({ ...formData, medicines: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/prescriptions', formData);
      setToast({ message: 'Prescription created!', type: 'success' });
      setIsModalOpen(false);
      fetchPrescriptions();
    } catch (error) {
      setToast({ message: 'Failed!', type: 'error' });
    }
  };

  const handlePrint = (prescription) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html><head><title>Prescription</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        .header { text-align: center; border-bottom: 3px solid #0EA5E9; padding-bottom: 20px; margin-bottom: 30px; }
        h1 { color: #0EA5E9; margin: 0; }
        .info { margin: 20px 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #0EA5E9; color: white; }
      </style>
      </head><body>
        <div class="header">
          <h1>🏥 MediCare Pro Hospital</h1>
          <p>Hospital Management System</p>
        </div>
        <div class="info">
          <p><strong>Patient:</strong> ${prescription.patientId?.name} (${prescription.patientId?.age}y, ${prescription.patientId?.gender})</p>
          <p><strong>Doctor:</strong> ${prescription.doctorId?.name} - ${prescription.doctorId?.specialization}</p>
          <p><strong>Date:</strong> ${new Date(prescription.createdAt).toLocaleDateString()}</p>
          <p><strong>Diagnosis:</strong> ${prescription.diagnosis || 'N/A'}</p>
        </div>
        <h3>Medicines</h3>
        <table>
          <thead><tr><th>Medicine</th><th>Dosage</th><th>Duration</th><th>Instructions</th></tr></thead>
          <tbody>
            ${prescription.medicines.map(m => `
              <tr>
                <td>${m.name}</td>
                <td>${m.dosage}</td>
                <td>${m.duration}</td>
                <td>${m.instructions}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${prescription.notes ? `<div style="margin-top:20px"><p><strong>Notes:</strong> ${prescription.notes}</p></div>` : ''}
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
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
        <h1 className="text-2xl font-bold text-gray-800">💊 Prescriptions</h1>
        <button onClick={() => setIsModalOpen(true)} className="btn-gradient text-white px-6 py-3 rounded-xl font-medium">
          + New Prescription
        </button>
      </div>

      <div className="bg-white rounded-2xl card-shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6">Patient</th>
              <th className="text-left py-4 px-6">Doctor</th>
              <th className="text-left py-4 px-6">Date</th>
              <th className="text-left py-4 px-6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr key={p._id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">{p.patientId?.name}</td>
                <td className="py-4 px-6">{p.doctorId?.name}</td>
                <td className="py-4 px-6">{new Date(p.createdAt).toLocaleDateString()}</td>
                <td className="py-4 px-6">
                  <button onClick={() => setSelectedPrescription(p)} className="text-blue-600 mr-3">View</button>
                  <button onClick={() => handlePrint(p)} className="text-green-600">Print</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Prescription" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Completed Appointment *</label>
            <select
              value={formData.appointmentId}
              onChange={(e) => {
                const apt = appointments.find(a => a._id === e.target.value);
                setFormData({ 
                  ...formData, 
                  appointmentId: e.target.value,
                  patientId: apt?.patientId?._id || ''
                });
              }}
              className="w-full px-4 py-3 border rounded-xl"
              required
            >
              <option value="">Select Appointment</option>
              {appointments.map(a => (
                <option key={a._id} value={a._id}>
                  {a.patientId?.name} - {a.doctorId?.name} ({new Date(a.date).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Diagnosis</label>
            <input
              type="text"
              value={formData.diagnosis}
              onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
              className="w-full px-4 py-3 border rounded-xl"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Medicines</label>
            {formData.medicines.map((med, index) => (
              <div key={index} className="grid grid-cols-4 gap-2 mb-2 p-3 bg-gray-50 rounded-lg">
                <input placeholder="Name" value={med.name} onChange={(e) => updateMedicine(index, 'name', e.target.value)} className="px-3 py-2 border rounded" />
                <input placeholder="Dosage" value={med.dosage} onChange={(e) => updateMedicine(index, 'dosage', e.target.value)} className="px-3 py-2 border rounded" />
                <input placeholder="Duration" value={med.duration} onChange={(e) => updateMedicine(index, 'duration', e.target.value)} className="px-3 py-2 border rounded" />
                <div className="flex gap-1">
                  <input placeholder="Instructions" value={med.instructions} onChange={(e) => updateMedicine(index, 'instructions', e.target.value)} className="px-3 py-2 border rounded flex-1" />
                  <button type="button" onClick={() => removeMedicineRow(index)} className="bg-red-500 text-white px-3 rounded">✕</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={addMedicineRow} className="text-blue-600 font-medium">+ Add Medicine</button>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows="2" className="w-full px-4 py-3 border rounded-xl" />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 btn-gradient text-white py-3 rounded-xl">Create</button>
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-200 py-3 rounded-xl">Cancel</button>
          </div>
        </form>
      </Modal>

      {selectedPrescription && (
        <Modal isOpen={true} onClose={() => setSelectedPrescription(null)} title="Prescription Details" size="md">
          <div className="space-y-4">
            <div><strong>Patient:</strong> {selectedPrescription.patientId?.name}</div>
            <div><strong>Doctor:</strong> {selectedPrescription.doctorId?.name}</div>
            <div><strong>Diagnosis:</strong> {selectedPrescription.diagnosis || 'N/A'}</div>
            <div>
              <strong>Medicines:</strong>
              <ul className="list-disc ml-6 mt-2">
                {selectedPrescription.medicines.map((m, i) => (
                  <li key={i}>{m.name} - {m.dosage} ({m.duration})</li>
                ))}
              </ul>
            </div>
            <div><strong>Notes:</strong> {selectedPrescription.notes || 'N/A'}</div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Prescriptions;
