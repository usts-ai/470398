import React from 'react';
import { motion } from 'framer-motion';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  avatar: string;
}

interface UserCardProps {
  user: User;
  delay: number;
}

const UserCard: React.FC<UserCardProps> = ({ user, delay }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Actif':
        return 'bg-green-500';
      case 'En attente':
        return 'bg-yellow-500';
      case 'Inactif':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRoleColor = (role: string) => {
    return role === 'Admin' 
      ? 'from-purple-500 to-pink-500' 
      : 'from-blue-500 to-cyan-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl p-4 shadow-lg border border-white/20 hover:border-white/40 transition-all cursor-pointer"
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
          />
          <motion.div
            className={`absolute bottom-0 right-0 w-4 h-4 rounded-full ${getStatusColor(user.status)} border-2 border-slate-900`}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold truncate">{user.name}</h3>
          <p className="text-gray-400 text-xs truncate">{user.email}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <motion.span
          className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getRoleColor(user.role)} text-white`}
          whileHover={{ scale: 1.1 }}
        >
          {user.role}
        </motion.span>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(user.status)} text-white`}>
          {user.status}
        </span>
      </div>
    </motion.div>
  );
};

export default UserCard;
