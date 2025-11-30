// src/components/StatsCard.tsx
import { Stats } from '@/types';
import { FaCheckCircle, FaStar, FaTasks } from 'react-icons/fa';

interface StatsCardProps {
  stats: Stats;
}

export default function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-80 mb-1">Total Problems</p>
            <p className="text-3xl font-bold">{stats.totalProblems}</p>
          </div>
          <FaTasks className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-80 mb-1">Completed</p>
            <p className="text-3xl font-bold">{stats.completedProblems}</p>
          </div>
          <FaCheckCircle className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-80 mb-1">Starred</p>
            <p className="text-3xl font-bold">{stats.starredProblems}</p>
          </div>
          <FaStar className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-80 mb-1">Progress</p>
            <p className="text-3xl font-bold">{stats.progressPercentage}%</p>
          </div>
          <div className="text-4xl opacity-20">📊</div>
        </div>
      </div>
    </div>
  );
}
