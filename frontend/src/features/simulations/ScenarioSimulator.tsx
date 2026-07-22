import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchScenarios, apiClient } from '../../lib/api';
import { Target, Play, CheckCircle, Loader2 } from 'lucide-react';

export const ScenarioSimulator: React.FC = () => {
  const { data: templates, isLoading } = useQuery({
    queryKey: ['scenarios'],
    queryFn: fetchScenarios
  });

  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [simulationResult, setSimulationResult] = useState<any | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = async (id: string) => {
    setActiveSimulation(id);
    setIsSimulating(true);
    setSimulationResult(null);
    try {
      const { data } = await apiClient.post('/scenarios/run', { template_id: id });
      setTimeout(() => {
        setSimulationResult(data);
        setIsSimulating(false);
      }, 1500); // Artificial delay for effect
    } catch (error) {
      console.error(error);
      setIsSimulating(false);
    }
  };

  if (isLoading) {
    return <div className="p-6 text-slate-400">Loading templates...</div>;
  }

  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Target className="text-blue-500" /> Scenario Simulator
          </h2>
          <p className="text-slate-400 mt-2">Run predictive "What-If" simulations on the current supply chain state.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Templates List */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-lg p-4 overflow-y-auto">
          <h3 className="font-semibold text-white mb-4">Available Templates</h3>
          <div className="space-y-3">
            {templates?.map((t: any) => (
              <div 
                key={t.id} 
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  activeSimulation === t.id 
                    ? 'bg-blue-900/20 border-blue-500' 
                    : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                }`}
                onClick={() => setActiveSimulation(t.id)}
              >
                <h4 className="font-medium text-slate-200">{t.name}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{t.description}</p>
                <div className="flex gap-2 mt-3">
                  {t.parameters?.map((p: any, idx: number) => (
                    <span key={idx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded-full">
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simulation Execution Area */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col relative overflow-hidden">
          {!activeSimulation ? (
            <div className="flex-1 flex items-center justify-center text-slate-500 flex-col gap-4">
              <Target size={48} className="opacity-20" />
              <p>Select a scenario template to configure and run.</p>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              {(() => {
                const template = templates?.find((t: any) => t.id === activeSimulation);
                return (
                  <>
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-white">{template?.name}</h3>
                      <p className="text-slate-400 mt-1">{template?.description}</p>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 mb-6">
                      <h4 className="text-sm font-semibold text-slate-300 mb-3">Configuration Parameters</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {template?.parameters?.map((p: any, idx: number) => (
                          <div key={idx}>
                            <label className="text-xs text-slate-500">{p.name}</label>
                            <input 
                              type={p.type === 'number' ? 'number' : 'text'}
                              defaultValue={p.default}
                              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white mt-1"
                              disabled={isSimulating || !!simulationResult}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto flex gap-4 items-center">
                      <button 
                        onClick={() => runSimulation(template.id)}
                        disabled={isSimulating}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium flex items-center gap-2 disabled:opacity-50"
                      >
                        {isSimulating ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
                        {isSimulating ? 'Simulating Impact...' : 'Run Simulation'}
                      </button>
                      
                      {simulationResult && (
                        <span className="text-emerald-500 text-sm flex items-center gap-2">
                          <CheckCircle size={16} /> Simulation Complete
                        </span>
                      )}
                    </div>

                    {/* Results Overlay */}
                    {simulationResult && (
                      <div className="absolute top-0 right-0 w-80 h-full bg-slate-800 border-l border-slate-700 p-6 shadow-2xl animate-in slide-in-from-right">
                        <h4 className="font-bold text-white mb-4">Projected Impact</h4>
                        
                        <div className="space-y-4">
                          <div className="bg-slate-900 p-3 rounded-md border border-slate-700">
                            <p className="text-xs text-slate-400">Price Impact</p>
                            <p className="text-lg font-bold text-red-400">+{simulationResult.impact.estimated_price_increase_usd} USD/bbl</p>
                          </div>
                          
                          <div className="bg-slate-900 p-3 rounded-md border border-slate-700">
                            <p className="text-xs text-slate-400">Delayed Shipments</p>
                            <p className="text-lg font-bold text-orange-400">{simulationResult.impact.delayed_shipments} Vessels</p>
                          </div>

                          <div>
                            <p className="text-xs text-slate-400 mb-2">Affected Regions</p>
                            <div className="flex flex-wrap gap-2">
                              {simulationResult.impact.affected_regions.map((r: string) => (
                                <span key={r} className="text-xs bg-slate-700 text-slate-200 px-2 py-1 rounded">{r}</span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-700 mt-4">
                            <p className="text-xs font-semibold text-slate-300 mb-2">AI Recommended Mitigations</p>
                            <ul className="space-y-2">
                              {simulationResult.impact.recommended_actions.map((act: string, idx: number) => (
                                <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1" />
                                  {act}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
