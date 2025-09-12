import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { DivIcon } from 'leaflet';
import { MonitoringStation } from '../data/mockData';
import 'leaflet/dist/leaflet.css';

interface MonitoringMapProps {
  stations: MonitoringStation[];
  height?: number;
}

const MonitoringMap = ({ stations, height = 400 }: MonitoringMapProps) => {
  // Create custom markers based on status
  const createCustomIcon = (status: 'safe' | 'caution' | 'danger') => {
    const getColor = () => {
      switch (status) {
        case 'safe': return '#10b981';
        case 'caution': return '#f59e0b';
        case 'danger': return '#ef4444';
        default: return '#6b7280';
      }
    };

    return new DivIcon({
      className: 'custom-div-icon',
      html: `
        <div style="
          background-color: ${getColor()};
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          animation: pulse 2s infinite;
        "></div>
        <style>
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
          }
        </style>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-400';
      case 'caution': return 'text-yellow-400';
      case 'danger': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-green-500/20 border-green-500/50';
      case 'caution': return 'bg-yellow-500/20 border-yellow-500/50';
      case 'danger': return 'bg-red-500/20 border-red-500/50';
      default: return 'bg-gray-500/20 border-gray-500/50';
    }
  };

  // Center the map on India
  const indiaCenter: [number, number] = [20.5937, 78.9629];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="bg-gray-800 rounded-lg p-6 border border-gray-700"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">
          Monitoring Stations
        </h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-gray-300">Safe</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="text-gray-300">Caution</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-gray-300">Danger</span>
          </div>
        </div>
      </div>

      <div 
        className="rounded-lg overflow-hidden border border-gray-700"
        style={{ height: `${height}px` }}
      >
        <MapContainer
          center={indiaCenter}
          zoom={5}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className="filter brightness-75 contrast-125"
          />
          
          {stations.map((station) => (
            <Marker
              key={station.id}
              position={station.coordinates}
              icon={createCustomIcon(station.status)}
            >
              <Popup className="custom-popup">
                <div className={`p-3 rounded-lg border-2 ${getStatusBg(station.status)} min-w-64`}>
                  <div className="mb-3">
                    <h4 className="font-bold text-white text-lg mb-1">
                      {station.name}
                    </h4>
                    <p className="text-gray-300 text-sm">
                      {station.city}, {station.state}
                    </p>
                    <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium uppercase ${getStatusColor(station.status)}`}>
                      {station.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <h5 className="text-white font-medium text-sm mb-2">Current Levels (ppm):</h5>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-gray-700/50 p-2 rounded">
                        <span className="text-gray-400">Lead:</span>
                        <span className="text-white font-medium ml-1">
                          {station.pollutants.lead.toFixed(2)}
                        </span>
                      </div>
                      <div className="bg-gray-700/50 p-2 rounded">
                        <span className="text-gray-400">Mercury:</span>
                        <span className="text-white font-medium ml-1">
                          {station.pollutants.mercury.toFixed(2)}
                        </span>
                      </div>
                      <div className="bg-gray-700/50 p-2 rounded">
                        <span className="text-gray-400">Cadmium:</span>
                        <span className="text-white font-medium ml-1">
                          {station.pollutants.cadmium.toFixed(2)}
                        </span>
                      </div>
                      <div className="bg-gray-700/50 p-2 rounded">
                        <span className="text-gray-400">Arsenic:</span>
                        <span className="text-white font-medium ml-1">
                          {station.pollutants.arsenic.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-gray-600">
                    <p className="text-gray-400 text-xs">
                      Last updated: {station.lastUpdated.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </motion.div>
  );
};

export default MonitoringMap;