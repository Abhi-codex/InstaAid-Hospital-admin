import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Patient, Ambulance, Bed, Ward, Staff, DashboardStats, Notification } from '../types';
import { generateMockData } from '../utils/mockData';

interface HospitalState {
  patients: Patient[];
  ambulances: Ambulance[];
  beds: Bed[];
  wards: Ward[];
  staff: Staff[];
  stats: DashboardStats;
  notifications: Notification[];
  currentUser: { id: string; name: string; role: string } | null;
}

type HospitalAction = 
  | { type: 'SET_PATIENTS'; payload: Patient[] }
  | { type: 'ADD_PATIENT'; payload: Patient }
  | { type: 'UPDATE_PATIENT'; payload: { id: string; updates: Partial<Patient> } }
  | { type: 'UPDATE_AMBULANCE'; payload: { id: string; updates: Partial<Ambulance> } }
  | { type: 'UPDATE_BED'; payload: { id: string; updates: Partial<Bed> } }
  | { type: 'SET_STATS'; payload: DashboardStats }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'SET_USER'; payload: { id: string; name: string; role: string } };

const initialState: HospitalState = {
  patients: [],
  ambulances: [],
  beds: [],
  wards: [],
  staff: [],
  stats: {
    totalPatients: 0,
    admittedPatients: 0,
    dischargedToday: 0,
    criticalPatients: 0,
    totalBeds: 0,
    availableBeds: 0,
    occupancyRate: 0,
    totalAmbulances: 0,
    availableAmbulances: 0,
    emergencyCalls: 0,
    revenue: { today: 0, thisMonth: 0, thisYear: 0 }
  },
  notifications: [],
  currentUser: { id: '1', name: 'Dr. Rajesh Sharma', role: 'Admin' }
};

function hospitalReducer(state: HospitalState, action: HospitalAction): HospitalState {
  switch (action.type) {
    case 'SET_PATIENTS':
      return { ...state, patients: action.payload };
    case 'ADD_PATIENT':
      return { ...state, patients: [...state.patients, action.payload] };
    case 'UPDATE_PATIENT':
      return {
        ...state,
        patients: state.patients.map(p => 
          p.id === action.payload.id ? { ...p, ...action.payload.updates } : p
        )
      };
    case 'UPDATE_AMBULANCE':
      return {
        ...state,
        ambulances: state.ambulances.map(a => 
          a.id === action.payload.id ? { ...a, ...action.payload.updates } : a
        )
      };
    case 'UPDATE_BED':
      return {
        ...state,
        beds: state.beds.map(b => 
          b.id === action.payload.id ? { ...b, ...action.payload.updates } : b
        )
      };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => 
          n.id === action.payload ? { ...n, read: true } : n
        )
      };
    case 'SET_USER':
      return { ...state, currentUser: action.payload };
    default:
      return state;
  }
}

const HospitalContext = createContext<{
  state: HospitalState;
  dispatch: React.Dispatch<HospitalAction>;
} | null>(null);

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(hospitalReducer, initialState);

  useEffect(() => {
    // Initialize with mock data
    const mockData = generateMockData();
    dispatch({ type: 'SET_PATIENTS', payload: mockData.patients });
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Update stats
      const stats: DashboardStats = {
        totalPatients: mockData.patients.length,
        admittedPatients: mockData.patients.filter(p => p.status === 'Admitted').length,
        dischargedToday: Math.floor(Math.random() * 10) + 5,
        criticalPatients: mockData.patients.filter(p => p.status === 'Critical').length,
        totalBeds: 200,
        availableBeds: Math.floor(Math.random() * 50) + 30,
        occupancyRate: Math.floor(Math.random() * 30) + 70,
        totalAmbulances: 15,
        availableAmbulances: Math.floor(Math.random() * 8) + 7,
        emergencyCalls: Math.floor(Math.random() * 5) + 2,
        revenue: {
          today: Math.floor(Math.random() * 100000) + 150000,
          thisMonth: Math.floor(Math.random() * 1000000) + 2500000,
          thisYear: Math.floor(Math.random() * 10000000) + 25000000
        }
      };
      dispatch({ type: 'SET_STATS', payload: stats });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <HospitalContext.Provider value={{ state, dispatch }}>
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within HospitalProvider');
  }
  return context;
}