import React from 'react';
import { Clock, User, Truck, Bed, Phone } from 'lucide-react';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'patient',
      message: 'New patient Sunita Devi admitted to Emergency Ward',
      time: '2 minutes ago',
      icon: <User className="w-4 h-4" />,
      color: 'blue'
    },
    {
      id: 2,
      type: 'ambulance',
      message: 'Ambulance DL-01-AB-1234 dispatched for emergency',
      time: '5 minutes ago',
      icon: <Truck className="w-4 h-4" />,
      color: 'yellow'
    },
    {
      id: 3,
      type: 'bed',
      message: 'ICU Bed 205 marked as available',
      time: '10 minutes ago',
      icon: <Bed className="w-4 h-4" />,
      color: 'green'
    },
    {
      id: 4,
      type: 'emergency',
      message: 'Emergency call received - Chest pain case',
      time: '15 minutes ago',
      icon: <Phone className="w-4 h-4" />,
      color: 'red'
    },
    {
      id: 5,
      type: 'patient',
      message: 'Patient Rahul Sharma discharged successfully',
      time: '30 minutes ago',
      icon: <User className="w-4 h-4" />,
      color: 'green'
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
        <Clock className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${colorClasses[activity.color as keyof typeof colorClasses]}`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800 font-medium leading-relaxed">
                {activity.message}
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
          View all activity
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;