import { useState } from 'react';
import { HospitalProvider } from './context/HospitalContext';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import PatientList from './components/Patients/PatientList';
import AmbulanceTracking from './components/Ambulance/AmbulanceTracking';
import BedManagement from './components/Beds/BedManagement';
import EmergencyCenter from './components/Emergency/EmergencyCenter';
import CommunicationCenter from './components/Communication/CommunicationCenter';
import Settings from './components/Settings/Settings';
import Login from './components/login/Login';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientList />;
      case 'ambulance':
        return <AmbulanceTracking />;
      case 'beds':
        return <BedManagement />;
      case 'emergency':
        return <EmergencyCenter />;
      case 'communication':
        return <CommunicationCenter />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <HospitalProvider>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="flex-1 flex flex-col">
          {/* ✅ Logout function pass */}
          <Header onLogout={() => setIsLoggedIn(false)} />
          <main className="flex-1 overflow-auto">
            {renderActiveComponent()}
          </main>
        </div>
      </div>
    </HospitalProvider>
  );
}

export default App;
