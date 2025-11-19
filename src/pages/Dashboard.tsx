import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import ActivityFeed from '../components/ActivityFeed';
import UserCard from '../components/UserCard';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeUsers: 892,
    messages: 342,
    pendingActions: 18
  });

  const [chartData] = useState([
    { month: 'Jan', value: 45 },
    { month: 'Fév', value: 52 },
    { month: 'Mar', value: 48 },
    { month: 'Avr', value: 61 },
    { month: 'Mai', value: 55 },
    { month: 'Juin', value: 68 }
  ]);

  const [recentUsers] = useState([
    { id: 1, name: 'Sophie Martin', email: 'sophie.martin@example.com', role: 'Utilisateur', status: 'Actif', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
    { id: 2, name: 'Lucas Dubois', email: 'lucas.dubois@example.com', role: 'Admin', status: 'Actif', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
    { id: 3, name: 'Emma Bernard', email: 'emma.bernard@example.com', role: 'Utilisateur', status: 'En attente', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
    { id: 4, name: 'Thomas Leroy', email: 'thomas.leroy@example.com', role: 'Utilisateur', status: 'Actif', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' },
    { id: 5, name: 'Léa Moreau', email: 'lea.moreau@example.com', role: 'Utilisateur', status: 'Actif', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop' }
  ]);

  const [activities] = useState([
    { id: 1, type: 'user', message: 'Nouvel utilisateur inscrit : Sophie Martin', time: 'Il y a 5 min', icon: '👤' },
    { id: 2, type: 'message', message: 'Nouveau message de Lucas Dubois', time: 'Il y a 12 min', icon: '💬' },
    { id: 3, type: 'action', message: 'Statut mis à jour pour Emma Bernard', time: 'Il y a 18 min', icon: '✅' },
    { id: 4, type: 'user', message: 'Nouvel utilisateur inscrit : Thomas Leroy', time: 'Il y a 25 min', icon: '👤' },
    { id: 5, type: 'message', message: 'Nouveau message de Léa Moreau', time: 'Il y a 32 min', icon: '💬' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3) - 1,
        messages: prev.messages + Math.floor(Math.random() * 2)
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12 pt-24 md:pt-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Tableau de Bord Administrateur
            </h1>
            <p className="text-gray-300 text-lg md:text-xl">
              Gérez vos utilisateurs et suivez l'activité de la plateforme
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Utilisateurs Totaux"
              value={stats.totalUsers}
              icon="👥"
              color="from-blue-500 to-cyan-500"
              delay={0.1}
            />
            <StatCard
              title="Utilisateurs Actifs"
              value={stats.activeUsers}
              icon="✅"
              color="from-purple-500 to-pink-500"
              delay={0.2}
            />
            <StatCard
              title="Messages"
              value={stats.messages}
              icon="💬"
              color="from-cyan-500 to-teal-500"
              delay={0.3}
            />
            <StatCard
              title="Actions en Attente"
              value={stats.pendingActions}
              icon="⏳"
              color="from-orange-500 to-red-500"
              delay={0.4}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="lg:col-span-2"
            >
              <ChartCard data={chartData} />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <ActivityFeed activities={activities} />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-3xl">👥</span>
              Utilisateurs Récents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentUsers.map((user, index) => (
                <UserCard key={user.id} user={user} delay={0.8 + index * 0.1} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
