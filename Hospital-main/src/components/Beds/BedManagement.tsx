import React, { useState } from 'react';
import { Bed, Users, AlertTriangle, Filter, Plus } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

const BedManagement: React.FC = () => {
  useHospital();
  const [selectedWard, setSelectedWard] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  
  const mockBeds = [
    { id: '1', number: 'ICU-101', ward: 'ICU', type: 'ICU', status: 'Occupied', patient: 'Rahul Sharma', equipment: ['Ventilator', 'Heart Monitor'], dailyRate: 8000 },
    { id: '2', number: 'ICU-102', ward: 'ICU', type: 'ICU', status: 'Available', equipment: ['Ventilator', 'Heart Monitor'], dailyRate: 8000 },
    { id: '3', number: 'ICU-103', ward: 'ICU', type: 'ICU', status: 'Maintenance', equipment: ['Heart Monitor'], dailyRate: 8000 },
    { id: '4', number: 'Gen-201', ward: 'General Ward A', type: 'General', status: 'Occupied', patient: 'Sunita Devi', equipment: ['Oxygen Supply'], dailyRate: 2000 },
    { id: '5', number: 'Gen-202', ward: 'General Ward A', type: 'General', status: 'Available', equipment: ['Oxygen Supply'], dailyRate: 2000 },
    { id: '6', number: 'Gen-203', ward: 'General Ward A', type: 'General', status: 'Reserved', equipment: ['Oxygen Supply'], dailyRate: 2000 },
    { id: '7', number: 'Emer-301', ward: 'Emergency', type: 'Emergency', status: 'Occupied', patient: 'Arjun Patel', equipment: ['Defibrillator'], dailyRate: 5000 },
    { id: '8', number: 'Emer-302', ward: 'Emergency', type: 'Emergency', status: 'Available', equipment: ['Emergency Kit'], dailyRate: 5000 },
    { id: '9', number: 'Iso-401', ward: 'Isolation', type: 'Isolation', status: 'Available', equipment: ['Negative Pressure'], dailyRate: 12000 },
    { id: '10', number: 'Iso-402', ward: 'Isolation', type: 'Isolation', status: 'Occupied', patient: 'COVID Patient', equipment: ['Negative Pressure', 'Ventilator'], dailyRate: 12000 },
  ];

  const filteredBeds = mockBeds.filter(bed => {
    const matchesWard = selectedWard === 'All' || bed.ward === selectedWard;
    const matchesStatus = selectedStatus === 'All' || bed.status === selectedStatus;
    return matchesWard && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Occupied':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Reserved':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Maintenance':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getBedTypeColor = (type: string) => {
    switch (type) {
      case 'ICU':
        return 'bg-red-50 border-red-200';
      case 'Emergency':
        return 'bg-orange-50 border-orange-200';
      case 'Isolation':
        return 'bg-purple-50 border-purple-200';
      case 'General':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const wards = ['All', 'ICU', 'General Ward A', 'Emergency', 'Isolation'];
  const statuses = ['All', 'Available', 'Occupied', 'Reserved', 'Maintenance'];

  const wardStats = wards.slice(1).map(ward => {
    const wardBeds = mockBeds.filter(bed => bed.ward === ward);
    const occupied = wardBeds.filter(bed => bed.status === 'Occupied').length;
    const available = wardBeds.filter(bed => bed.status === 'Available').length;
    const total = wardBeds.length;
    const occupancyRate = total > 0 ? Math.round((occupied / total) * 100) : 0;
    
    return { ward, occupied, available, total, occupancyRate };
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Bed Management</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Bed</span>
        </button>
      </div>

      {/* Ward Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {wardStats.map((stat) => (
          <div key={stat.ward} className="bg-white rounded-xl border p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-800">{stat.ward}</h3>
              <Bed className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Beds:</span>
                <span className="font-medium">{stat.total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available:</span>
                <span className="font-medium text-green-600">{stat.available}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Occupied:</span>
                <span className="font-medium text-red-600">{stat.occupied}</span>
              </div>
              <div className="pt-2">
                <div className="flex justify-between text-xs mb-1">
                  <span>Occupancy Rate</span>
                  <span>{stat.occupancyRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${stat.occupancyRate > 80 ? 'bg-red-500' : stat.occupancyRate > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${stat.occupancyRate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={selectedWard}
            onChange={(e) => setSelectedWard(e.target.value)}
          >
            {wards.map(ward => (
              <option key={ward} value={ward}>{ward}</option>
            ))}
          </select>
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
        <div className="flex-1" />
        <div className="flex items-center space-x-2 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Occupied</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Reserved</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span>Maintenance</span>
          </div>
        </div>
      </div>

      {/* Bed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredBeds.map((bed) => (
          <div key={bed.id} className={`rounded-xl border-2 p-4 ${getBedTypeColor(bed.type)} hover:shadow-md transition-all cursor-pointer`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-gray-800">{bed.number}</h3>
                <p className="text-sm text-gray-600">{bed.ward}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(bed.status)}`}>
                {bed.status}
              </span>
            </div>

            {bed.patient && (
              <div className="mb-3 bg-white bg-opacity-50 rounded-lg p-2">
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-gray-800">{bed.patient}</span>
                </div>
              </div>
            )}

            <div className="mb-3">
              <p className="text-xs font-medium text-gray-700 mb-1">Equipment:</p>
              <div className="flex flex-wrap gap-1">
                {bed.equipment.map((item, index) => (
                  <span key={index} className="bg-white bg-opacity-70 text-xs px-2 py-1 rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Rate/Day:</span>
              <span className="font-bold text-gray-800">₹{bed.dailyRate.toLocaleString('en-IN')}</span>
            </div>

            {bed.status === 'Maintenance' && (
              <div className="mt-2 flex items-center text-xs text-orange-600">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Maintenance Required
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredBeds.length === 0 && (
        <div className="text-center py-12">
          <Bed className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No beds found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default BedManagement;