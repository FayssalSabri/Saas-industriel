import React from 'react';
import { Activity, AlertTriangle, Clock, TrendingUp } from 'lucide-react';

const StatsOverview: React.FC = () => {
  const stats = [
    { label: 'Machines surveillées', value: '24', icon: Activity, color: 'text-blue-600 bg-blue-50' },
    { label: 'Alertes actives', value: '3', icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
    { label: 'Maintenance programmée', value: '7', icon: Clock, color: 'text-amber-600 bg-amber-50' },
    { label: 'Efficacité globale', value: '94%', icon: TrendingUp, color: 'text-green-600 bg-green-50' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;