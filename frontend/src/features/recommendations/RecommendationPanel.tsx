import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRecommendations, apiClient } from '../../lib/api';
import { Zap, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

export const RecommendationPanel: React.FC = () => {
  const { data: recommendations, isLoading, refetch } = useQuery({
    queryKey: ['recommendations'],
    queryFn: fetchRecommendations
  });

  const [executingId, setExecutingId] = useState<string | null>(null);

  const executeAction = async (id: string) => {
    setExecutingId(id);
    try {
      await apiClient.post('/recommendations/execute', { recommendation_id: id });
      // In real life we'd update state or refetch to mark as done
      setTimeout(() => {
        setExecutingId(null);
        refetch(); // Simplistic refetch to simulate state update
      }, 1000);
    } catch (error) {
      console.error(error);
      setExecutingId(null);
    }
  };

  if (isLoading) {
    return <div className="p-6 text-slate-400">Loading recommendations...</div>;
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Zap className="text-emerald-500" /> AI Recommendations
        </h2>
        <p className="text-slate-400 mt-2">Autonomous mitigation strategies for identified supply chain risks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations?.map((rec: any) => (
          <div key={rec.id} className="bg-slate-900 border border-slate-800 p-5 rounded-lg flex flex-col h-full relative">
            {rec.status === 'approved' && (
              <div className="absolute top-0 left-0 w-full h-full bg-slate-900/80 rounded-lg flex items-center justify-center z-10 backdrop-blur-[1px]">
                <div className="bg-slate-800 p-4 rounded-full flex items-center gap-2 text-emerald-500 border border-slate-700 shadow-2xl">
                  <CheckCircle2 size={24} /> <span className="font-bold">Action Executed</span>
                </div>
              </div>
            )}
            
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xs font-semibold px-2 py-1 rounded-full border uppercase ${getPriorityColor(rec.priority)}`}>
                {rec.priority} Priority
              </span>
              <span className="text-xs text-slate-500 font-medium bg-slate-800 px-2 py-1 rounded uppercase">
                {rec.category}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2">{rec.title}</h3>
            <p className="text-sm text-slate-400 mb-6 flex-1 leading-relaxed">{rec.description}</p>
            
            <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-800">
              <div>
                <p className="text-xs text-slate-500 font-medium">Confidence Score</p>
                <p className="text-lg font-bold text-emerald-400">{(rec.confidence_score * 100).toFixed(0)}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium text-right mb-1">Est. Cost</p>
                <p className="text-sm font-semibold text-slate-300">
                  {rec.estimated_cost_usd > 0 ? `$${(rec.estimated_cost_usd / 1000000).toFixed(1)}M` : 'Minimal'}
                </p>
              </div>
            </div>

            <button
              onClick={() => executeAction(rec.id)}
              disabled={executingId === rec.id || rec.status === 'approved'}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              {executingId === rec.id ? (
                <><Loader2 className="animate-spin" size={18} /> Executing...</>
              ) : (
                <>Execute Action <ArrowRight size={18} /></>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
