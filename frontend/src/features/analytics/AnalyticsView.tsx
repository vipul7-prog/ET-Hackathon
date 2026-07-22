import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAnalyticsData } from '../../lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, Cell } from 'recharts';

export const AnalyticsView: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalyticsData,
  });

  if (isLoading) {
    return <div className="flex h-full items-center justify-center text-slate-400">Loading Analytics...</div>;
  }

  return (
    <div className="flex flex-col h-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Advanced Analytics</h2>
        <p className="text-slate-400">Deep dive into supply chain metrics and historical trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Supply vs Demand Forecast</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.supply_demand || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend />
                <Line type="monotone" dataKey="supply_bpd" stroke="#3b82f6" strokeWidth={2} name="Supply (bpd)" />
                <Line type="monotone" dataKey="demand_bpd" stroke="#ef4444" strokeWidth={2} name="Demand (bpd)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Supplier Reliability Index</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.supplier_reliability || []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis dataKey="supplier_id" type="category" stroke="#94a3b8" fontSize={12} width={80} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                />
                <Bar dataKey="score" name="Reliability Score" radius={[0, 4, 4, 0]}>
                  {
                    (data?.supplier_reliability || []).map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.score > 0.90 ? '#10b981' : entry.score > 0.75 ? '#eab308' : '#ef4444'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
