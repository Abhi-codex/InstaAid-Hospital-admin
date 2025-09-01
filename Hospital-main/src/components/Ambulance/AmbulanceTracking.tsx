import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { MapPin, Phone, Fuel, Settings, Activity } from 'lucide-react';

// Add this declaration to inform TypeScript about the google property on window
declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

// Mock data for the hospital ambulances.
const mockAmbulances = [
  {
    id: 'amb1',
    vehicleNumber: 'DL 1C 1234',
    type: 'Basic Life Support',
    status: 'En Route',
    currentLocation: { lat: 28.6253, lng: 77.2185 }, // Near Connaught Place
    fuelLevel: 75,
    assignedPatient: 'John Doe',
    driver: {
      name: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      license: 'DL01A123456789'
    },
    equipment: {
      oxygen: true,
      defibrillator: true,
      meds: true
    },
    lastMaintenance: new Date('2024-07-20')
  },
  {
    id: 'amb2',
    vehicleNumber: 'DL 2C 5678',
    type: 'Advanced Life Support',
    status: 'Available',
    currentLocation: { lat: 28.5833, lng: 77.2625 }, // Near AIIMS
    fuelLevel: 90,
    assignedPatient: null,
    driver: {
      name: 'Priya Sharma',
      phone: '+91 99887 76655',
      license: 'DL02B987654321'
    },
    equipment: {
      oxygen: true,
      defibrillator: true,
      ventilator: true,
      meds: true
    },
    lastMaintenance: new Date('2024-08-10')
  },
  {
    id: 'amb3',
    vehicleNumber: 'DL 3C 9101',
    type: 'Mobile ICU',
    status: 'At Hospital',
    currentLocation: { lat: 28.6139, lng: 77.2090 }, // Central Delhi
    fuelLevel: 45,
    assignedPatient: 'Jane Smith',
    driver: {
      name: 'Vikram Singh',
      phone: '+91 88776 65544',
      license: 'DL03C543210987'
    },
    equipment: {
      oxygen: true,
      defibrillator: true,
      ventilator: true,
      meds: true,
      ecg: true
    },
    lastMaintenance: new Date('2024-07-25')
  },
];

// Define the type for the hospital context value.
type Ambulance = typeof mockAmbulances[number];
type HospitalContextType = {
  state: {
    ambulances: Ambulance[];
  };
};

// Mock Context for demonstration purposes.
const HospitalContext = createContext<HospitalContextType | undefined>(undefined);
const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error("useHospital must be used within a HospitalContext.Provider");
  }
  return context;
};

const AmbulanceTracking = () => {
  // Access the mock state from the context.
  const { state } = useHospital();
  const [selectedAmbulance, setSelectedAmbulance] = useState<string | null>(null);
  
  // Use a ref to hold the map's DOM element.
  const mapDivRef = useRef(null);
  // Use a ref to hold the map instance itself.
  const mapRef = useRef<any>(null);
  // Use a ref to hold the info window instance.
  const infoWindowRef = useRef<any>(null);
  // Use a map to store and easily retrieve marker instances by ambulance ID.
  const markersRef = useRef(new Map());

  // Function to open the Google Maps info window for a specific ambulance.
  const openInfoWindow = (ambulance: Ambulance, marker: any) => {
    if (!infoWindowRef.current || !mapRef.current) return;
    infoWindowRef.current.setContent(
      `
      <div style="font-family: Inter, sans-serif; padding: 5px;">
        <h4 style="font-weight: 600; margin: 0; font-size: 16px;">${ambulance.vehicleNumber}</h4>
        <p style="margin: 0; color: #666; font-size: 12px;">${ambulance.type}</p>
        <p style="margin: 5px 0 0 0; font-size: 14px; display: flex; align-items: center;">
          <img src="https://lucide.dev/icons/navigation.svg" style="width: 14px; height: 14px; margin-right: 4px;">
          ${ambulance.status}
        </p>
        <p style="margin: 2px 0 0 0; font-size: 14px; display: flex; align-items: center;">
          <img src="https://lucide.dev/icons/phone.svg" style="width: 14px; height: 14px; margin-right: 4px;">
          ${ambulance.driver.name}
        </p>
        <p style="margin: 2px 0 0 0; font-size: 14px; display: flex; align-items: center;">
          <img src="https://lucide.dev/icons/fuel.svg" style="width: 14px; height: 14px; margin-right: 4px;">
          Fuel: ${ambulance.fuelLevel}%
        </p>
      </div>
      `
    );
    infoWindowRef.current.open(mapRef.current, marker);
  };
  
  // This function handles the rendering of the Google Map and its markers.
  const renderMap = () => {
    // Check if the map container and Google Maps API are available.
    if (!mapDivRef.current || !window.google) {
      return;
    }

    const mapOptions = {
      center: { lat: 28.6139, lng: 77.2090 },
      zoom: 12,
    };

    // Create the new map instance.
    const map = new window.google.maps.Map(mapDivRef.current, mapOptions);
    mapRef.current = map;
    infoWindowRef.current = new window.google.maps.InfoWindow();

    // Loop through the ambulances and create a marker for each one.
    state.ambulances.forEach(ambulance => {
      const marker = new window.google.maps.Marker({
        position: ambulance.currentLocation,
        map: map,
        title: ambulance.vehicleNumber,
        icon: {
          url: 'https://cdn-icons-png.flaticon.com/512/3257/3257321.png',
          scaledSize: new window.google.maps.Size(32, 32),
        }
      });

      // Add a click listener to each marker.
      marker.addListener('click', () => {
        setSelectedAmbulance(ambulance.id);
        openInfoWindow(ambulance, marker);
      });
      
      // Store the marker in the ref for easy access later.
      markersRef.current.set(ambulance.id, marker);
    });

    // If an ambulance was previously selected, open its info window on map load.
    if (selectedAmbulance) {
      const selectedMarker = markersRef.current.get(selectedAmbulance);
      const selectedAmbulanceData = state.ambulances.find(a => a.id === selectedAmbulance);
      if (selectedMarker && selectedAmbulanceData) {
        openInfoWindow(selectedAmbulanceData, selectedMarker);
      }
    }
  };

  // Main effect to load the Google Maps script.
  useEffect(() => {
    // This global function will be called by the Google Maps script when it loads.
    window.initMap = renderMap;
    
    // Check if the script has already been added to the document.
    const existingScript = document.getElementById('google-maps-script');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&callback=initMap`;
      script.id = 'google-maps-script';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    } else {
      // If the script exists, and the API is already loaded, render the map.
      if (typeof window.google === 'object' && typeof window.google.maps === 'object' && mapDivRef.current) {
        renderMap();
      }
    }
  }, []);

  // Effect to handle map updates when a new ambulance is selected from the list.
  useEffect(() => {
    if (selectedAmbulance && mapRef.current) {
      const selectedAmbulanceData = state.ambulances.find(a => a.id === selectedAmbulance);
      const selectedMarker = markersRef.current.get(selectedAmbulance);
      if (selectedAmbulanceData && selectedMarker) {
        // Pan the map and open the info window for the selected ambulance.
        mapRef.current.panTo(selectedAmbulanceData.currentLocation);
        openInfoWindow(selectedAmbulanceData, selectedMarker);
      }
    }
  }, [selectedAmbulance, state.ambulances]);

  // Helper functions for Tailwind CSS classes.
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'En Route':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'At Hospital':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Offline':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Maintenance':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getFuelColor = (level: number) => {
    if (level > 50) return 'text-green-600';
    if (level > 25) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen font-inter">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">Ambulance Tracking</h1>
        <div className="flex space-x-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            Dispatch Ambulance
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors">
            Emergency SOS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ambulance List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Active Ambulances</h2>
          {state.ambulances.map((ambulance) => (
            <div
              key={ambulance.id}
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedAmbulance === ambulance.id ? 'ring-2 ring-blue-500 border-blue-200' : ''
              }`}
              onClick={() => setSelectedAmbulance(ambulance.id)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{ambulance.vehicleNumber}</h3>
                  <p className="text-sm text-gray-600">{ambulance.type}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(ambulance.status)}`}>
                  {ambulance.status}
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  Lat: {ambulance.currentLocation.lat.toFixed(4)}, Lng: {ambulance.currentLocation.lng.toFixed(4)}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {ambulance.driver.name}
                </div>
                <div className="flex items-center text-sm">
                  <Fuel className="w-4 h-4 mr-2" />
                  <span className={getFuelColor(ambulance.fuelLevel)}>
                    {ambulance.fuelLevel}% Fuel
                  </span>
                </div>
              </div>

              {ambulance.assignedPatient && (
                <div className="bg-blue-50 rounded-lg p-2">
                  <p className="text-xs font-medium text-blue-800">
                    Assigned Patient: {ambulance.assignedPatient}
                  </p>
                </div>
              )}

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                <button className="flex items-center text-xs text-blue-600 hover:text-blue-700">
                  <Phone className="w-3 h-3 mr-1" />
                  Call Driver
                </button>
                <button className="flex items-center text-xs text-gray-600 hover:text-gray-700">
                  <Settings className="w-3 h-3 mr-1" />
                  Settings
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Map and Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map Section */}
          <div className="bg-white rounded-xl border p-6 h-96">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Live Map Tracking</h3>
              <div className="flex space-x-2">
                <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-sm hover:bg-blue-200 transition-colors">
                  Traffic View
                </button>
                <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                  Satellite
                </button>
              </div>
            </div>
            {/* Google Maps Container */}
            <div ref={mapDivRef} className="rounded-lg h-80 relative overflow-hidden">
              {/* This div will be replaced by the Google Map */}
            </div>
          </div>

          {/* Selected Ambulance Details */}
          {selectedAmbulance && (
            <div className="bg-white rounded-xl border p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Ambulance Details</h3>
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              
              {(() => {
                const ambulance = state.ambulances.find(a => a.id === selectedAmbulance);
                if (!ambulance) return null;
                
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Vehicle Information</h4>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Vehicle No:</span> {ambulance.vehicleNumber}</p>
                          <p><span className="font-medium">Type:</span> {ambulance.type}</p>
                          <p><span className="font-medium">Status:</span> {ambulance.status}</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Driver Information</h4>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Name:</span> {ambulance.driver.name}</p>
                          <p><span className="font-medium">Phone:</span> {ambulance.driver.phone}</p>
                          <p><span className="font-medium">License:</span> {ambulance.driver.license}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Equipment Status</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {Object.entries(ambulance.equipment).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between">
                              <span className="capitalize">{key}:</span>
                              <span className={value ? 'text-green-600' : 'text-red-600'}>
                                {value ? '✓ Available' : '✗ Not Available'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Vehicle Status</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span>Fuel Level:</span>
                            <span className={getFuelColor(ambulance.fuelLevel)}>{ambulance.fuelLevel}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Last Maintenance:</span>
                            <span>{ambulance.lastMaintenance.toLocaleDateString('en-IN')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main App component to wrap everything and provide a mock context.
const App = () => {
    // We create a mock state object to simulate the context.
    const mockState = {
        ambulances: mockAmbulances,
    };

    return (
        <HospitalContext.Provider value={{ state: mockState }}>
            <AmbulanceTracking />
        </HospitalContext.Provider>
    );
};

export default App;
