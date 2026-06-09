import { useState, useEffect } from 'react';
import API from '../api/axios';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await API.get('/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white card-shadow">
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.name} 👋
        </h1>
        <p className="text-white/90">{formatDate()}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon="🔵"
          title="Total Patients"
          value={stats?.totalPatients || 0}
          gradient="from-blue-500 to-blue-600"
          percentage={12}
        />
        <StatCard
          icon="🟢"
          title="Total Doctors"
          value={stats?.totalDoctors || 0}
          gradient="from-green-500 to-green-600"
          percentage={5}
        />
        <StatCard
          icon="🟣"
          title="Today's Appointments"
          value={stats?.todayAppointments || 0}
          gradient="from-purple-500 to-purple-600"
          percentage={8}
        />
        <StatCard
          icon="🟠"
          title="Completed Today"
          value={stats?.completedToday || 0}
          gradient="from-orange-500 to-orange-600"
          percentage={15}
        />
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-2xl card-shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Appointments</h2>
        
        {stats?.recentAppointments && stats.recentAppointments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Patient</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Doctor</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentAppointments.map((apt) => (
                  <tr key={apt._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-800">{apt.patientId?.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-800">
                      <div>
                        <p className="font-medium">{apt.doctorId?.name}</p>
                        <p className="text-xs text-gray-500">{apt.doctorId?.specialization}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800">
                      {new Date(apt.date).toLocaleDateString()} - {apt.time}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={apt.status}>{apt.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No recent appointments found</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {(user?.role === 'admin' || user?.role === 'receptionist') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl card-shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-gradient text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all">
                + New Patient
              </button>
              <button className="w-full btn-gradient text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all">
                + New Appointment
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl card-shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Pending Tasks</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm text-gray-700">Pending Appointments</span>
                <span className="text-lg font-bold text-yellow-600">{stats?.pendingAppointments || 0}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm text-gray-700">Active Patients</span>
                <span className="text-lg font-bold text-blue-600">{stats?.totalPatients || 0}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
