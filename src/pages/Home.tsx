import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Droplets, Shield, AlertTriangle, TrendingUp, MapPin, Activity } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Activity,
      title: 'Real-time Monitoring',
      description: 'Track heavy metal pollution levels across monitoring stations in real-time.',
      color: 'text-blue-400'
    },
    {
      icon: MapPin,
      title: 'Interactive Maps',
      description: 'Visualize pollution data on interactive maps with location-based insights.',
      color: 'text-green-400'
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Analyze trends and patterns in water quality data with comprehensive charts.',
      color: 'text-purple-400'
    },
    {
      icon: AlertTriangle,
      title: 'Instant Alerts',
      description: 'Receive immediate notifications when pollution levels exceed safe thresholds.',
      color: 'text-red-400'
    }
  ];

  const stats = [
    { label: 'Monitoring Stations', value: '8', icon: MapPin },
    { label: 'Cities Covered', value: '8', icon: Droplets },
    { label: 'Active Alerts', value: '4', icon: AlertTriangle },
    { label: 'Safe Stations', value: '3', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900/50 to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              BioShield
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                {' '}Environmental Monitoring
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Advanced environmental monitoring and analysis of heavy metal pollution in water bodies across India. 
              Track contamination levels, receive alerts, and make informed decisions with BioShield's comprehensive protection system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  View Dashboard
                </motion.button>
              </Link>
              <Link to="/analytics">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Explore Analytics
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-gray-700 rounded-lg p-6 hover:bg-gray-600 transition-colors duration-200">
                    <Icon className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              BioShield: Environmental Protection Solutions
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Our advanced BioShield monitoring system provides complete environmental protection 
              with cutting-edge technology and real-time insights for water quality management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all duration-300 hover:scale-105"
                >
                  <Icon className={`h-12 w-12 ${feature.color} mb-4`} />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Start Environmental Protection with BioShield
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Access real-time environmental data, receive critical alerts, and make informed decisions 
              to protect our water resources with BioShield's comprehensive monitoring system.
            </p>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Get Started
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;