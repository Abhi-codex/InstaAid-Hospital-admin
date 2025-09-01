import { Patient, Ambulance, Bed, Ward } from '../types';

export function generateMockData() {
  const patients: Patient[] = [
    {
      id: '1',
      name: 'Rahul Sharma',
      age: 34,
      gender: 'Male',
      phone: '+91-9876543210',
      email: 'rahul.sharma@email.com',
      aadharNumber: '1234-5678-9012',
      address: 'Sector 15, Gurgaon, Haryana',
      emergencyContact: {
        name: 'Priya Sharma',
        phone: '+91-9876543211',
        relation: 'Wife'
      },
      medicalHistory: ['Diabetes', 'Hypertension'],
      allergies: ['Penicillin'],
      currentMedications: ['Metformin', 'Amlodipine'],
      admissionDate: new Date('2024-01-15'),
      status: 'Admitted',
      condition: 'Stable',
      assignedDoctor: 'Dr. Anjali Gupta',
      assignedBed: 'ICU-101',
      insurance: {
        provider: 'Star Health',
        policyNumber: 'SH123456789',
        coverageAmount: 500000
      },
      billing: {
        totalAmount: 45000,
        paidAmount: 25000,
        pendingAmount: 20000,
        items: [
          { id: '1', description: 'Room Charges', quantity: 3, rate: 5000, total: 15000, category: 'Room' },
          { id: '2', description: 'Doctor Consultation', quantity: 2, rate: 1500, total: 3000, category: 'Doctor' }
        ]
      }
    },
    {
      id: '2',
      name: 'Sunita Devi',
      age: 45,
      gender: 'Female',
      phone: '+91-9876543212',
      email: 'sunita.devi@email.com',
      aadharNumber: '2345-6789-0123',
      address: 'Lajpat Nagar, New Delhi',
      emergencyContact: {
        name: 'Raj Kumar',
        phone: '+91-9876543213',
        relation: 'Husband'
      },
      medicalHistory: ['Asthma'],
      allergies: [],
      currentMedications: ['Albuterol'],
      status: 'Incoming',
      condition: 'Emergency - Chest Pain',
      billing: {
        totalAmount: 0,
        paidAmount: 0,
        pendingAmount: 0,
        items: []
      }
    },
    {
      id: '3',
      name: 'Arjun Patel',
      age: 28,
      gender: 'Male',
      phone: '+91-9876543214',
      email: 'arjun.patel@email.com',
      aadharNumber: '3456-7890-1234',
      address: 'Vastrapur, Ahmedabad, Gujarat',
      emergencyContact: {
        name: 'Kavya Patel',
        phone: '+91-9876543215',
        relation: 'Sister'
      },
      medicalHistory: [],
      allergies: ['Dust'],
      currentMedications: [],
      status: 'Critical',
      condition: 'Motor Vehicle Accident',
      assignedDoctor: 'Dr. Vikram Singh',
      assignedBed: 'Emergency-203',
      billing: {
        totalAmount: 125000,
        paidAmount: 50000,
        pendingAmount: 75000,
        items: [
          { id: '3', description: 'Emergency Surgery', quantity: 1, rate: 85000, total: 85000, category: 'Procedure' },
          { id: '4', description: 'Blood Transfusion', quantity: 2, rate: 5000, total: 10000, category: 'Procedure' }
        ]
      }
    }
  ];

  const ambulances: Ambulance[] = [
    {
      id: '1',
      vehicleNumber: 'DL-01-AB-1234',
      type: 'Advanced Life Support',
      status: 'Available',
      currentLocation: { lat: 28.6139, lng: 77.2090 },
      driver: {
        name: 'Suresh Kumar',
        phone: '+91-9876543220',
        license: 'DL12345678'
      },
      equipment: {
        oxygen: true,
        ventilator: true,
        defibrillator: true,
        stretcher: true
      },
      lastMaintenance: new Date('2024-01-01'),
      fuelLevel: 85
    },
    {
      id: '2',
      vehicleNumber: 'HR-26-CD-5678',
      type: 'Mobile ICU',
      status: 'En Route',
      currentLocation: { lat: 28.4595, lng: 77.0266 },
      driver: {
        name: 'Ramesh Singh',
        phone: '+91-9876543221',
        license: 'HR87654321'
      },
      assignedPatient: '2',
      equipment: {
        oxygen: true,
        ventilator: true,
        defibrillator: true,
        stretcher: true
      },
      lastMaintenance: new Date('2023-12-15'),
      fuelLevel: 60
    }
  ];

  const beds: Bed[] = [
    {
      id: '1',
      number: 'ICU-101',
      ward: 'ICU',
      type: 'ICU',
      status: 'Occupied',
      patient: '1',
      equipment: ['Ventilator', 'Heart Monitor', 'IV Drip'],
      dailyRate: 8000
    },
    {
      id: '2',
      number: 'General-205',
      ward: 'General Ward A',
      type: 'General',
      status: 'Available',
      equipment: ['Oxygen Supply'],
      dailyRate: 2000
    },
    {
      id: '3',
      number: 'Emergency-203',
      ward: 'Emergency',
      type: 'Emergency',
      status: 'Occupied',
      patient: '3',
      equipment: ['Defibrillator', 'Emergency Kit'],
      dailyRate: 5000
    }
  ];

  const wards: Ward[] = [
    {
      id: '1',
      name: 'ICU',
      type: 'ICU',
      totalBeds: 20,
      availableBeds: 3,
      occupiedBeds: 17,
      capacity: 85
    },
    {
      id: '2',
      name: 'General Ward A',
      type: 'General',
      totalBeds: 50,
      availableBeds: 12,
      occupiedBeds: 38,
      capacity: 76
    },
    {
      id: '3',
      name: 'Emergency',
      type: 'Emergency',
      totalBeds: 15,
      availableBeds: 2,
      occupiedBeds: 13,
      capacity: 87
    }
  ];

  return { patients, ambulances, beds, wards };
}