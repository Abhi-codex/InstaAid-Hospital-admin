import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

const ChartCard: React.FC = () => {
  // Mock data for the chart
  const data = [
    { day: 'Mon', patients: 25, revenue: 125000 },
    { day: 'Tue', patients: 32, revenue: 168000 },
    { day: 'Wed', patients: 28, revenue: 142000 },
    { day: 'Thu', patients: 35, revenue: 185000 },
    { day: 'Fri', patients: 42, revenue: 225000 },
    { day: 'Sat', patients: 38, revenue: 195000 },
    { day: 'Sun', patients: 30, revenue: 155000 },
  ];

  const maxPatients = Math.max(...data.map(d => d.patients));

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Weekly Overview</h3>
        <BarChart3 className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-600 w-8">{item.day}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2 w-32">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(item.patients / maxPatients) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">{item.patients} patients</p>
              <p className="text-xs text-gray-500">₹{(item.revenue / 1000).toFixed(0)}K</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Weekly Growth</span>
          <div className="flex items-center">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-sm font-semibold text-green-600">+12.5%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;