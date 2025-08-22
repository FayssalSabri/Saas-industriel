import React, { useState } from 'react';
import MachineCard from './components/MachineCard';
import FileUploadButton from './components/FileUploadButton';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import { Filter } from 'lucide-react';

function App() {
  const machines = [
    { 
      id: 1, 
      name: 'Machine de soudage X-2000', 
      riskLevel: 'low' as const, 
      probability: 15,
      lastMaintenance: '12/01/2025',
      nextMaintenance: '26/01/2025',
      status: 'operational' as const
    },
    { 
      id: 2, 
      name: 'Ligne de production Alpha', 
      riskLevel: 'medium' as const, 
      probability: 45,
      lastMaintenance: '08/01/2025',
      nextMaintenance: '22/01/2025',
      status: 'maintenance' as const
    },
    { 
      id: 3, 
      name: 'Compresseur M-01', 
      riskLevel: 'high' as const, 
      probability: 85,
      lastMaintenance: '05/01/2025',
      nextMaintenance: '23/01/2025',
      status: 'alert' as const
    },
    { 
      id: 4, 
      name: 'Robot assemblage R-300', 
      riskLevel: 'low' as const, 
      probability: 8,
      lastMaintenance: '15/01/2025',
      nextMaintenance: '29/01/2025',
      status: 'operational' as const
    },
    { 
      id: 5, 
      name: 'Convoyeur principal C-12', 
      riskLevel: 'medium' as const, 
      probability: 35,
      lastMaintenance: '10/01/2025',
      nextMaintenance: '24/01/2025',
      status: 'operational' as const
    },
    { 
      id: 6, 
      name: 'Système hydraulique H-45', 
      riskLevel: 'high' as const, 
      probability: 78,
      lastMaintenance: '03/01/2025',
      nextMaintenance: '20/01/2025',
      status: 'alert' as const
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        <Header />
        
        {/* Section upload et filtres */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
              <Filter size={20} />
              <span>Filtrer</span>
            </button>
            <select className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Tous les risques</option>
              <option>Risque élevé</option>
              <option>Risque moyen</option>
              <option>Risque faible</option>
            </select>
          </div>
          <FileUploadButton />
        </div>

        <StatsOverview />
        
        {/* Grille des machines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map(machine => (
            <MachineCard
              key={machine.id}
              name={machine.name}
              riskLevel={machine.riskLevel}
              probability={machine.probability}
              lastMaintenance={machine.lastMaintenance}
              nextMaintenance={machine.nextMaintenance}
              status={machine.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;