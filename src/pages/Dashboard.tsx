import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import MonitoringCard from '../components/MonitoringCard';
import PollutionChart from '../components/PollutionChart';
import MonitoringMap from '../components/MonitoringMap';
import AlertsPanel from '../components/AlertsPanel';
import { 
  monitoringStations, 
  generateTimeSeriesData, 
  mockAlerts,
  Alert 
} from '../data/mockData';

const Dashboard = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  
  // Generate time series data
  const timeSeriesData = useMemo(() => generateTimeSeriesData(), []);
  
  // Calculate overall pollution metrics from all stations
  const overallMetrics = useMemo(() => {
    const totals = monitoringStations.reduce(
      (acc, station) => ({
        lead: acc.lead + station.pollutants.lead,
        mercury: acc.mercury + station.pollutants.mercury,
        cadmium: acc.cadmium + station.pollutants.cadmium,
        arsenic: acc.arsenic + station.pollutants.arsenic,
      }),
      { lead: 0, mercury: 0, cadmium: 0, arsenic: 0 }
    );

    const count = monitoringStations.length;
    return {
      lead: totals.lead / count,
      mercury: totals.mercury / count,
      cadmium: totals.cadmium / count,
      arsenic: totals.arsenic / count,
    };
  }, []);

  // Determine status based on thresholds
  const getStatus = (value: number, safeLimit: number, cautionLimit: number): 'safe' | 'caution' | 'danger' => {
    if (value <= safeLimit) return 'safe';
    if (value <= cautionLimit) return 'caution';
    return 'danger';
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, acknowledged: true }
          : alert
      )
    );
  };

  // Define thresholds for each pollutant (in ppm)
  const thresholds = {
    lead: { safe: 0.2, caution: 0.5 },
    mercury: { safe: 0.05, caution: 0.1 },
    cadmium: { safe: 0.03, caution: 0.06 },
    arsenic: { safe: 0.05, caution: 0.1 },
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            BioShield Monitoring Dashboard
          </h1>
          <p className="text-gray-300">
            Real-time environmental monitoring of heavy metal pollution across India
          </p>
        </motion.div>

        {/* Monitoring Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MonitoringCard
            title="Lead (Pb)"
            value={overallMetrics.lead}
            unit="ppm"
            status={getStatus(overallMetrics.lead, thresholds.lead.safe, thresholds.lead.caution)}
            trend="up"
            change={12.5}
            threshold={thresholds.lead}
          />
          <MonitoringCard
            title="Mercury (Hg)"
            value={overallMetrics.mercury}
            unit="ppm"
            status={getStatus(overallMetrics.mercury, thresholds.mercury.safe, thresholds.mercury.caution)}
            trend="stable"
            change={2.1}
            threshold={thresholds.mercury}
          />
          <MonitoringCard
            title="Cadmium (Cd)"
            value={overallMetrics.cadmium}
            unit="ppm"
            status={getStatus(overallMetrics.cadmium, thresholds.cadmium.safe, thresholds.cadmium.caution)}
            trend="down"
            change={5.3}
            threshold={thresholds.cadmium}
          />
          <MonitoringCard
            title="Arsenic (As)"
            value={overallMetrics.arsenic}
            unit="ppm"
            status={getStatus(overallMetrics.arsenic, thresholds.arsenic.safe, thresholds.arsenic.caution)}
            trend="up"
            change={8.7}
            threshold={thresholds.arsenic}
          />
        </div>

        {/* Charts and Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Time Series Chart */}
          <PollutionChart data={timeSeriesData} height={400} />
          
          {/* Interactive Map */}
          <MonitoringMap stations={monitoringStations} height={400} />
        </div>

        {/* Alerts Panel */}
        <AlertsPanel 
          alerts={alerts} 
          onAcknowledge={handleAcknowledgeAlert}
        />
      </div>
    </div>
  );
};

export default Dashboard;