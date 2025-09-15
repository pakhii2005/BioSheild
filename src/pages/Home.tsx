import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Droplets, Shield, AlertTriangle, TrendingUp, MapPin, Activity, ArrowRight, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

// Animated Water Wave Logo Component
const WaterWaveLogo = () => {
  return (
    <div className="relative w-16 h-16 rounded-3xl overflow-hidden bg-gradient-to-b from-gray-700 to-gray-800">
      {/* Shield icon as background */}
      <div className="absolute inset-0 flex items-center justify-center z-30">
        <Shield className="h-10 w-10 text-white" />
      </div>
      
      {/* Base water background */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400" />
      
      {/* First wave layer - most prominent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-cyan-500 to-blue-400"
        animate={{
          clipPath: [
            'polygon(0 45%, 15% 40%, 30% 45%, 45% 35%, 60% 45%, 75% 40%, 90% 45%, 100% 40%, 100% 100%, 0% 100%)',
            'polygon(0 35%, 15% 45%, 30% 35%, 45% 40%, 60% 35%, 75% 45%, 90% 35%, 100% 45%, 100% 100%, 0% 100%)',
            'polygon(0 40%, 15% 35%, 30% 40%, 45% 45%, 60% 40%, 75% 35%, 90% 40%, 100% 35%, 100% 100%, 0% 100%)',
            'polygon(0 45%, 15% 40%, 30% 45%, 45% 35%, 60% 45%, 75% 40%, 90% 45%, 100% 40%, 100% 100%, 0% 100%)'
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Second wave layer */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-blue-500 to-cyan-400 opacity-80"
        animate={{
          clipPath: [
            'polygon(0 55%, 20% 50%, 40% 55%, 60% 45%, 80% 55%, 100% 50%, 100% 100%, 0% 100%)',
            'polygon(0 50%, 20% 55%, 40% 45%, 60% 55%, 80% 45%, 100% 55%, 100% 100%, 0% 100%)',
            'polygon(0 45%, 20% 50%, 40% 50%, 60% 55%, 80% 50%, 100% 45%, 100% 100%, 0% 100%)',
            'polygon(0 55%, 20% 50%, 40% 55%, 60% 45%, 80% 55%, 100% 50%, 100% 100%, 0% 100%)'
          ]
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.8
        }}
      />
      
      {/* Third wave layer - subtle accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-green-400 to-cyan-300 opacity-60"
        animate={{
          clipPath: [
            'polygon(0 65%, 25% 60%, 50% 65%, 75% 55%, 100% 65%, 100% 100%, 0% 100%)',
            'polygon(0 60%, 25% 65%, 50% 55%, 75% 65%, 100% 55%, 100% 100%, 0% 100%)',
            'polygon(0 55%, 25% 60%, 50% 60%, 75% 65%, 100% 60%, 100% 100%, 0% 100%)',
            'polygon(0 65%, 25% 60%, 50% 65%, 75% 55%, 100% 65%, 100% 100%, 0% 100%)'
          ]
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4
        }}
      />
      
      {/* Water surface highlights */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-transparent to-white/30"
        animate={{
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

// Water Droplet Animation Component
const WaterDroplet = ({ delay = 0, size = 'small', position = { left: '20%', top: '10%' } }) => {
  const sizeClasses = {
    small: 'w-2 h-2',
    medium: 'w-3 h-3',
    large: 'w-4 h-4'
  };

  return (
    <motion.div
      className={`absolute ${sizeClasses[size]} bg-gradient-to-b from-blue-400 to-blue-600 rounded-full opacity-20`}
      style={position}
      animate={{
        y: [0, -20, 0],
        scale: [1, 1.1, 1],
        opacity: [0.2, 0.4, 0.2]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
        ease: "easeInOut"
      }}
    />
  );
};

// Floating Particle Component
const FloatingParticle = ({ delay = 0, duration = 4 }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setPosition({
      x: Math.random() * 100,
      y: Math.random() * 100
    });
  }, []);

  return (
    <motion.div
      className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
        opacity: [0.1, 0.3, 0.1]
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut"
      }}
    />
  );
};

const Home = () => {
  const features = [
    {
      icon: Activity,
      title: 'Real-time Monitoring',
      description: 'Track heavy metal pollution levels across monitoring stations in real-time.',
      gradient: 'from-blue-500 to-cyan-500',
      shadowColor: 'shadow-blue-500/25'
    },
    {
      icon: MapPin,
      title: 'Interactive Maps',
      description: 'Visualize pollution data on interactive maps with location-based insights.',
      gradient: 'from-green-500 to-emerald-500',
      shadowColor: 'shadow-green-500/25'
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Analyze trends and patterns in water quality data with comprehensive charts.',
      gradient: 'from-purple-500 to-violet-500',
      shadowColor: 'shadow-purple-500/25'
    },
    {
      icon: AlertTriangle,
      title: 'Instant Alerts',
      description: 'Receive immediate notifications when pollution levels exceed safe thresholds.',
      gradient: 'from-red-500 to-pink-500',
      shadowColor: 'shadow-red-500/25'
    }
  ];

  const stats = [
    { label: 'Monitoring Stations', value: '5', icon: MapPin, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Cities Covered', value: '5', icon: Droplets, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'Active Alerts', value: '4', icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { label: 'Safe Stations', value: '2', icon: Shield, color: 'text-emerald-400', bg: 'bg-emerald-500/10' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-17">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background Pattern */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-blue-500/10"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1))',
              'linear-gradient(90deg, rgba(59, 130, 246, 0.1), rgba(34, 197, 94, 0.1))',
              'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1))'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)'
        }} />
        
        {/* Water Droplet Animations */}
        <WaterDroplet delay={0} size="small" position={{ left: '15%', top: '20%' }} />
        <WaterDroplet delay={1} size="medium" position={{ left: '85%', top: '15%' }} />
        <WaterDroplet delay={0.5} size="large" position={{ left: '75%', top: '60%' }} />
        <WaterDroplet delay={1.5} size="small" position={{ left: '25%', top: '70%' }} />
        <WaterDroplet delay={2} size="medium" position={{ left: '90%', top: '45%' }} />
        
        {/* Floating Particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} duration={4 + i * 0.3} />
        ))}
        
        <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-24 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* App Icon with Water Drop Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center mb-6 relative"
            >
              <motion.div 
                className="bg-gradient-to-r from-green-400 to-blue-500 p-6 rounded-3xl shadow-2xl shadow-green-500/25"
                animate={{
                  boxShadow: [
                    '0 25px 50px -12px rgba(34, 197, 94, 0.25)',
                    '0 25px 50px -12px rgba(59, 130, 246, 0.25)',
                    '0 25px 50px -12px rgba(34, 197, 94, 0.25)'
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <WaterWaveLogo />
              </motion.div>
              
              {/* Floating water drops around icon */}
              <motion.div
                className="absolute -top-2 -right-2 w-3 h-3 bg-blue-400 rounded-full opacity-60"
                animate={{
                  y: [-5, 5, -5],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className="absolute -bottom-2 -left-2 w-2 h-2 bg-green-400 rounded-full opacity-60"
                animate={{
                  y: [5, -5, 5],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
              />
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                BioShield
              </span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 font-medium">
                Environmental Monitor
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Advanced environmental monitoring and analysis of heavy metal pollution in water bodies across India. 
              Your comprehensive protection system for water quality management.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/dashboard" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    y: -4,
                    boxShadow: "0 25px 50px -12px rgba(34, 197, 94, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-full sm:w-auto bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-green-500/25 transition-all duration-300 flex items-center justify-center space-x-2 overflow-hidden group"
                >
                  <Play className="h-5 w-5" />
                  <span>Start Monitoring</span>
                </motion.button>
              </Link>
              <Link to="/analytics" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    y: -4,
                    borderColor: "rgba(59, 130, 246, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-full sm:w-auto bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 overflow-hidden group"
                >
                  <span>View Analytics</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="px-4 sm:px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer group min-h-[160px] w-full flex flex-col justify-between"
                >
                  <div className="flex-1 flex flex-col items-center text-center">
                    <motion.div 
                      className={`${stat.bg} rounded-2xl p-3 w-fit mb-4 relative overflow-hidden`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </motion.div>
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm font-medium group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors text-center">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Environmental Protection
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Advanced features designed to provide comprehensive water quality monitoring and environmental protection.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30, rotateX: 20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  whileHover={{ 
                    y: -10,
                    rotateX: -5,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  className="group perspective-1000"
                >
                  <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 dark:border-gray-700 transition-all duration-500 relative overflow-hidden">
                    
                    <motion.div 
                      className={`bg-gradient-to-r ${feature.gradient} rounded-2xl p-4 w-fit mb-6 shadow-lg ${feature.shadowColor} relative z-10`}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: [0, -5, 5, 0]
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </motion.div>
                    
                    <motion.h3 
                      className="text-2xl font-bold text-gray-900 dark:text-white mb-3 relative z-10"
                      whileHover={{ scale: 1.05 }}
                    >
                      {feature.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-600 dark:text-gray-300 leading-relaxed relative z-10"
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {feature.description}
                    </motion.p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 dark:border-gray-700"
          >
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-4 w-fit mx-auto mb-6">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Protect Our Environment?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Start monitoring water quality and environmental conditions with BioShield's comprehensive protection system.
            </p>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  y: -4,
                  boxShadow: "0 25px 50px -12px rgba(34, 197, 94, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                className="relative bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-500/25 transition-all duration-300 inline-flex items-center space-x-2 overflow-hidden group"
              >
                <span className="relative z-10">Start Monitoring Now</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;