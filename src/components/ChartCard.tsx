import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  month: string;
  value: number;
}

interface ChartCardProps {
  data: ChartData[];
}

const ChartCard: React.FC<ChartCardProps> = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-3xl">📊</span>
        Évolution des Utilisateurs Actifs
      </h2>
      <div className="h-64 flex items-end justify-between gap-2">
        {data.map((item, index) => {
          const height = ((item.value - minValue) / range) * 100;
          return (
            <motion.div
              key={item.month}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: `${height}%`, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
              whileHover={{ scale: 1.1 }}
              className="flex-1 flex flex-col items-center group cursor-pointer"
            >
              <motion.div
                className="w-full rounded-t-lg bg-gradient-to-t from-blue-500 via-purple-500 to-cyan-500 relative overflow-hidden"
                style={{ height: '100%' }}
                whileHover={{ opacity: 0.9 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                />
              </motion.div>
              <span className="text-gray-300 text-xs mt-2 group-hover:text-white transition-colors">
                {item.month}
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className="text-white text-xs font-semibold mt-1"
              >
                {item.value}
              </motion.span>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Moyenne mensuelle</span>
          <span className="text-white font-semibold">
            {Math.round(data.reduce((acc, d) => acc + d.value, 0) / data.length)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
