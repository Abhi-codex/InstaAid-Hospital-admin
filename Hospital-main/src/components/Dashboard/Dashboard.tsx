import React from 'react';
import { 
  Users, 
  Bed, 
  Truck, 
  Phone, 
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import StatsCard from './StatsCard';
import ChartCard from './ChartCard';
import RecentActivity from './RecentActivity';

const Dashboard: React.FC = () => {
  const { state } = useHospital();
  const { stats, patients } = state;

  const criticalPatients = patients.filter(p => p.status === 'Critical');
  const incomingPatients = patients.filter(p => p.status === 'Incoming');

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Hospital Dashboard</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('en-IN')}</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Patients"
          value={stats.totalPatients}
          icon={<Users className="w-6 h-6" />}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Available Beds"
          value={stats.availableBeds}
          total={stats.totalBeds}
          icon={<Bed className="w-6 h-6" />}
          color="green"
          trend={{ value: 5, isPositive: false }}
        />
        <StatsCard
          title="Active Ambulances"
          value={stats.availableAmbulances}
          total={stats.totalAmbulances}
          icon={<Truck className="w-6 h-6" />}
          color="yellow"
          trend={{ value: 2, isPositive: true }}
        />
        <StatsCard
          title="Emergency Calls"
          value={stats.emergencyCalls}
          icon={<Phone className="w-6 h-6" />}
          color="red"
          trend={{ value: 8, isPositive: true }}
        />
      </div>

      
      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard />
        <RecentActivity />
      </div>

      {/* Critical Alerts */}
      {(criticalPatients.length > 0 || incomingPatients.length > 0) && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
            Critical Alerts
          </h3>
          <div className="space-y-3">
            {criticalPatients.map(patient => (
              <div key={patient.id} className="flex items-center justify-between bg-red-50 p-3 rounded-lg border border-red-200">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                  <div>
                    <p className="font-medium text-red-800">{patient.name}</p>
                    <p className="text-sm text-red-600">{patient.condition}</p>
                  </div>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                  CRITICAL
                </span>
              </div>
            ))}
            {incomingPatients.map(patient => (
              <div key={patient.id} className="flex items-center justify-between bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3 animate-pulse"></div>
                  <div>
                    <p className="font-medium text-yellow-800">{patient.name}</p>
                    <p className="text-sm text-yellow-600">{patient.condition}</p>
                  </div>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">
                  INCOMING
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;