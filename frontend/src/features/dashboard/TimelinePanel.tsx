import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchTimeline } from '../../lib/api';
import { Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export const TimelinePanel: React.FC = () => {
  const { data: timeline, isLoading } = useQuery({
    queryKey: ['timeline'],
    queryFn: fetchTimeline,
    refetchInterval: 15000,
  });

  if (isLoading) {
    return <div className="p-4 text-slate-400">Loading timeline...</div>;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'disruption': return <AlertTriangle className="text-orange-500" size={16} />;
      case 'resolution': return <CheckCircle2 className="text-emerald-500" size={16} />;
      default: return <Clock className="text-slate-400" size={16} />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex flex-col h-[400px]">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Clock size={18} /> Event Timeline
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {timeline?.map((event: any, idx: number) => (
            <div key={event.id} className="relative flex gap-4">
              {/* Line connector */}
              {idx !== timeline.length - 1 && (
                <div className="absolute left-[11px] top-6 bottom-[-24px] w-[2px] bg-slate-800" />
              )}
              
              <div className="relative z-10 w-6 h-6 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                {getIcon(event.type)}
              </div>
              
              <div className="flex-1 pb-2">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="text-sm font-medium text-slate-200">{event.title}</h4>
                  <span className="text-[10px] text-slate-500 whitespace-nowrap ml-2">
                    {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
