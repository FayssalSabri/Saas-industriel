import React from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  BarChart3,
  Settings,
  Clock,
  Shield
} from 'lucide-react';

interface MachineCardProps {
  name: string;
  riskLevel: 'low' | 'medium' | 'high';
  probability: number;
  lastMaintenance: string;
  nextMaintenance: string;
  status: 'operational' | 'maintenance' | 'alert';
}

const MachineCard: React.FC<MachineCardProps> = ({ 
  name, 
  riskLevel, 
  probability, 
  lastMaintenance, 
  nextMaintenance, 
  status 
}) => {
  const getRiskConfig = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low':
        return {
          color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
          bgGradient: 'from-emerald-50 to-green-50',
          icon: CheckCircle,
          textColor: 'text-emerald-700'
        };
      case 'medium':
        return {
          color: 'text-amber-600 bg-amber-50 border-amber-200',
          bgGradient: 'from-amber-50 to-yellow-50',
          icon: Clock,
          textColor: 'text-amber-700'
        };
      case 'high':
        return {
          color: 'text-red-600 bg-red-50 border-red-200',
          bgGradient: 'from-red-50 to-rose-50',
          icon: AlertTriangle,
          textColor: 'text-red-700'
        };
      default:
        return {
          color: 'text-gray-500 bg-gray-50 border-gray-200',
          bgGradient: 'from-gray-50 to-slate-50',
          icon: Shield,
          textColor: 'text-gray-600'
        };
    }
  };

  const config = getRiskConfig(riskLevel);
  const IconComponent = config.icon;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'text-green-500';
      case 'maintenance':
        return 'text-yellow-500';
      case 'alert':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className={`relative bg-gradient-to-br ${config.bgGradient} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group`}>
      {/* Effet de gradient subtil en overlay */}
      <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative p-6">
        {/* En-tête avec statut */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(status)}`}></div>
            <span className="text-sm font-medium text-gray-600 capitalize">{status}</span>
          </div>
          <div className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold border ${config.color}`}>
            <IconComponent size={14} />
            <span>{riskLevel.toUpperCase()}</span>
          </div>
        </div>

        {/* Nom de la machine */}
        <h3 className="text-xl font-bold text-gray-800 mb-4 leading-tight">{name}</h3>

        {/* Probabilité de panne avec indicateur visuel */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Probabilité de panne</span>
            <span className={`text-2xl font-bold ${config.textColor}`}>{probability}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                riskLevel === 'low' ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                riskLevel === 'medium' ? 'bg-gradient-to-r from-yellow-400 to-amber-500' :
                'bg-gradient-to-r from-red-400 to-rose-500'
              }`}
              style={{ width: `${probability}%` }}
            ></div>
          </div>
        </div>

        {/* Informations de maintenance */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Dernière maintenance:</span>
            <span className="font-medium text-gray-800">{lastMaintenance}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Prochaine maintenance:</span>
            <span className="font-medium text-gray-800">{nextMaintenance}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-gray-200/60 flex justify-between">
          <button className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
            <BarChart3 size={16} />
            <span>Voir détails</span>
          </button>
          <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-700 font-medium transition-colors">
            <Settings size={16} />
            <span>Config</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MachineCard;