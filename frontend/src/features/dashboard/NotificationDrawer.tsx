import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchNotifications } from '../../lib/api';
import { Bell, AlertCircle, Info, ShieldAlert } from 'lucide-react';

export const NotificationDrawer: React.FC = () => {
  const { data: notifications, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
    refetchInterval: 15000,
  });

  if (isLoading) {
    return <div className="p-4 text-slate-400">Loading alerts...</div>;
  }

  const getIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <ShieldAlert className="text-red-500" size={18} />;
      case 'high': return <AlertCircle className="text-orange-500" size={18} />;
      case 'medium': return <AlertCircle className="text-yellow-500" size={18} />;
      default: return <Info className="text-blue-500" size={18} />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex flex-col h-[400px]">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Bell size={18} /> System Alerts
        </h3>
        <span className="bg-red-500/20 text-red-500 text-xs px-2 py-1 rounded-full font-medium">
          {notifications?.filter((n: any) => n.status === 'active').length || 0} Active
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notifications?.map((alert: any) => (
          <div 
            key={alert.id} 
            className={`p-3 rounded-md border ${
              alert.status === 'active' ? 'border-slate-700 bg-slate-800/50' : 'border-slate-800 bg-slate-900 opacity-60'
            }`}
          >
            <div className="flex gap-3">
              <div className="mt-0.5">{getIcon(alert.severity)}</div>
              <div>
                <h4 className="text-sm font-medium text-slate-200">{alert.title}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{alert.message}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] text-slate-500">{new Date(alert.timestamp).toLocaleString()}</span>
                  <span className="text-[10px] font-medium text-slate-400 uppercase">{alert.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
