import React, { useState } from 'react';
import { Phone, MessageSquare, AlertTriangle, Clock, MapPin, Users } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

const EmergencyCenter: React.FC = () => {
  const { state } = useHospital();
  const [activeCall, setActiveCall] = useState<string | null>(null);

  const emergencyContacts = [
    { id: '1', name: 'Ambulance Control Room', phone: '108', whatsapp: '+91-9876543100', priority: 'High' },
    { id: '2', name: 'Fire Department', phone: '101', priority: 'High' },
    { id: '3', name: 'Police Emergency', phone: '100', priority: 'High' },
    { id: '4', name: 'Dr. Emergency On-Call', phone: '+91-9876543201', whatsapp: '+91-9876543201', priority: 'High' },
    { id: '5', name: 'Hospital Director', phone: '+91-9876543202', priority: 'Medium' },
    { id: '6', name: 'Blood Bank Emergency', phone: '+91-9876543203', priority: 'High' },
  ];

  const recentEmergencyCalls = [
    { id: '1', patient: 'Unknown', condition: 'Cardiac Arrest', time: '2 min ago', location: 'Connaught Place', status: 'En Route' },
    { id: '2', patient: 'Sunita Devi', condition: 'Chest Pain', time: '15 min ago', location: 'Lajpat Nagar', status: 'At Hospital' },
    { id: '3', patient: 'Road Accident Victim', condition: 'Multiple Injuries', time: '32 min ago', location: 'Ring Road', status: 'Admitted' },
    { id: '4', patient: 'Elderly Male', condition: 'Difficulty Breathing', time: '1 hr ago', location: 'Karol Bagh', status: 'Discharged' },
  ];

  const handleCall = (phone: string) => {
    setActiveCall(phone);
    // Simulate call duration
    setTimeout(() => setActiveCall(null), 5000);
  };

  const handleWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone.replace('+', '').replace('-', '')}`, '_blank');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En Route': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'At Hospital': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Admitted': return 'bg-green-100 text-green-800 border-green-200';
      case 'Discharged': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Emergency Control Center</h1>
        <div className="flex space-x-2">
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors animate-pulse">
            <AlertTriangle className="w-5 h-5" />
            <span>EMERGENCY SOS</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Emergency Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Phone className="w-5 h-5 text-red-500 mr-2" />
            Emergency Contacts
          </h3>
          <div className="space-y-3">
            {emergencyContacts.map(contact => (
              <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{contact.name}</p>
                  <p className="text-sm text-gray-600">{contact.phone}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(contact.priority)}`}>
                    {contact.priority}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCall(contact.phone)}
                    disabled={activeCall === contact.phone}
                    className={`p-2 rounded-lg transition-colors ${
                      activeCall === contact.phone
                        ? 'bg-green-100 text-green-600 animate-pulse'
                        : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  {contact.whatsapp && (
                    <button
                      onClick={() => handleWhatsApp(contact.whatsapp!)}
                      className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Emergency Calls */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Clock className="w-5 h-5 text-orange-500 mr-2" />
            Recent Emergency Calls
          </h3>
          <div className="space-y-4">
            {recentEmergencyCalls.map(call => (
              <div key={call.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{call.patient}</h4>
                    <p className="text-sm text-red-600 font-medium">{call.condition}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(call.status)}`}>
                    {call.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {call.location}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {call.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Critical Cases</p>
              <p className="text-2xl font-bold text-red-800">{state.stats.criticalPatients}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">En Route</p>
              <p className="text-2xl font-bold text-yellow-800">3</p>
            </div>
            <Phone className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Available Staff</p>
              <p className="text-2xl font-bold text-blue-800">24</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Response Time</p>
              <p className="text-2xl font-bold text-green-800">8.2min</p>
            </div>
            <Clock className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Active Call Indicator */}
      {activeCall && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white rounded-lg p-4 shadow-lg animate-bounce">
          <div className="flex items-center space-x-2">
            <Phone className="w-5 h-5 animate-pulse" />
            <span>Calling {activeCall}...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyCenter;