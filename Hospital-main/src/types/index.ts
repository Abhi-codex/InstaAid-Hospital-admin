export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  aadharNumber: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  medicalHistory: string[];
  allergies: string[];
  currentMedications: string[];
  admissionDate?: Date;
  dischargeDate?: Date;
  status: 'Incoming' | 'Admitted' | 'Discharged' | 'Critical';
  condition: string;
  assignedDoctor?: string;
  assignedBed?: string;
  insurance?: {
    provider: string;
    policyNumber: string;
    coverageAmount: number;
  };
  billing: {
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
    items: BillingItem[];
  };
}

export interface BillingItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  total: number;
  category: 'Medicine' | 'Procedure' | 'Room' | 'Doctor' | 'Equipment';
}

export interface Ambulance {
  id: string;
  vehicleNumber: string;
  type: 'Basic Life Support' | 'Advanced Life Support' | 'Mobile ICU';
  status: 'Available' | 'En Route' | 'At Hospital' | 'Offline' | 'Maintenance';
  currentLocation: {
    lat: number;
    lng: number;
  };
  driver: {
    name: string;
    phone: string;
    license: string;
  };
  assignedPatient?: string;
  equipment: {
    oxygen: boolean;
    ventilator: boolean;
    defibrillator: boolean;
    stretcher: boolean;
  };
  lastMaintenance: Date;
  fuelLevel: number;
}

export interface Bed {
  id: string;
  number: string;
  ward: string;
  type: 'General' | 'ICU' | 'Emergency' | 'Isolation' | 'Maternity';
  status: 'Available' | 'Occupied' | 'Maintenance' | 'Reserved';
  patient?: string;
  equipment: string[];
  dailyRate: number;
}

export interface Ward {
  id: string;
  name: string;
  type: 'General' | 'ICU' | 'Emergency' | 'Isolation' | 'Maternity';
  totalBeds: number;
  availableBeds: number;
  occupiedBeds: number;
  capacity: number;
}

export interface Staff {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Admin' | 'Ambulance Driver' | 'Technician';
  specialization?: string;
  phone: string;
  email: string;
  shift: 'Morning' | 'Evening' | 'Night';
  status: 'On Duty' | 'Off Duty' | 'Emergency';
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  whatsapp?: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'Emergency' | 'Info' | 'Warning' | 'Success';
  timestamp: Date;
  read: boolean;
  recipient: string;
}

export interface DashboardStats {
  totalPatients: number;
  admittedPatients: number;
  dischargedToday: number;
  criticalPatients: number;
  totalBeds: number;
  availableBeds: number;
  occupancyRate: number;
  totalAmbulances: number;
  availableAmbulances: number;
  emergencyCalls: number;
  revenue: {
    today: number;
    thisMonth: number;
    thisYear: number;
  };
}

export type UserRole = 'Admin' | 'Doctor' | 'Nurse' | 'Receptionist' | 'Ambulance Driver';