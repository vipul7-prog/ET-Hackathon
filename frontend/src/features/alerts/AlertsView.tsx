import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchNotifications as fetchAlerts } from '../../lib/api';
import { AlertTriangle, Info, AlertCircle, Clock, CheckCircle } from 'lucide-react';

export const AlertsView: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchAlerts,
    refetchInterval: 15000,
  });

  const alerts = data as any[];

  if (isLoading) {
    return <div className="flex h-full items-center justify-center text-slate-400">Loading Alerts...</div>;
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="text-red-500" size={24} />;
      case 'high': return <AlertCircle className="text-orange-500" size={24} />;
      default: return <Info className="text-blue-500" size={24} />;
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-950/30 border-red-900/50';
      case 'high': return 'bg-orange-950/30 border-orange-900/50';
      default: return 'bg-blue-950/30 border-blue-900/50';
    }
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">System Alerts</h2>
        <p className="text-slate-400">Real-time notifications for supply chain disruptions and critical events.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {alerts?.map((alert: any) => (
          <div 
            key={alert.id} 
            className={`p-4 rounded-lg border ${getSeverityBg(alert.severity)} flex items-start gap-4`}
          >
            <div className="mt-1">
              {getSeverityIcon(alert.severity)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-medium text-white">{alert.title}</h3>
                <span className="flex items-center text-xs text-slate-400">
                  <Clock size={12} className="mr-1" />
                  {new Date(alert.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1">{alert.description}</p>
              
              {alert.related_entities && alert.related_entities.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {alert.related_entities.map((entity: string, idx: number) => (
                    <span key={idx} className="text-[10px] uppercase bg-slate-800 text-slate-400 px-2 py-1 rounded">
                      {entity}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {(!alerts || alerts.length === 0) && (
          <div className="p-8 text-center border border-dashed border-slate-800 rounded-lg">
            <CheckCircle className="mx-auto text-emerald-500 mb-2" size={32} />
            <p className="text-slate-400">No active alerts at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
};
