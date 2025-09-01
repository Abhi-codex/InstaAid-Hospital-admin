import React, { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit2, Phone, Mail } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Patient } from '../../types';
import AddPatientForm from './AddPatientForm';

const PatientList: React.FC = () => {
  const { state, dispatch } = useHospital();
  const { patients } = state;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.phone.includes(searchTerm) ||
                         patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || patient.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Admitted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Incoming':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Discharged':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const handleAddPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString()
    };
    dispatch({ type: 'ADD_PATIENT', payload: newPatient });
    setShowAddForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Patient Management</h1>
        <button 
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Patient</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search patients by name, phone, or condition..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Incoming">Incoming</option>
            <option value="Admitted">Admitted</option>
            <option value="Critical">Critical</option>
            <option value="Discharged">Discharged</option>
          </select>
        </div>
      </div>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{patient.name}</h3>
                  <p className="text-sm text-gray-500">{patient.age} years • {patient.gender}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient.status)}`}>
                  {patient.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  {patient.phone}
                </div>
                {patient.email && (
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {patient.email}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">Condition:</p>
                <p className="text-sm text-gray-600">{patient.condition}</p>
              </div>

              {patient.assignedDoctor && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Assigned Doctor:</p>
                  <p className="text-sm text-blue-600">{patient.assignedDoctor}</p>
                </div>
              )}

              {patient.assignedBed && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Bed:</p>
                  <p className="text-sm text-gray-600">{patient.assignedBed}</p>
                </div>
              )}

              {patient.billing.totalAmount > 0 && (
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Billing:</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total: ₹{patient.billing.totalAmount.toLocaleString('en-IN')}</span>
                    <span className={`font-medium ${patient.billing.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      Pending: ₹{patient.billing.pendingAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>
                <button className="flex-1 bg-gray-50 text-gray-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-1">
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <p className="text-gray-500">No patients found matching your search criteria.</p>
        </div>
      )}

      {/* Add Patient Form Modal */}
      {showAddForm && (
        <AddPatientForm
          onClose={() => setShowAddForm(false)}
          onSave={handleAddPatient}
        />
      )}
    </div>
  );
};

export default PatientList;