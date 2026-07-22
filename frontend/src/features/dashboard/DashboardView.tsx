import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDashboardKPIs, fetchAnalyticsData } from '../../lib/api';
import { Droplet, DollarSign, Activity, AlertTriangle } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell
} from 'recharts';
import { TimelinePanel } from './TimelinePanel';
import { NotificationDrawer } from './NotificationDrawer';

export const DashboardView: React.FC = () => {
  const { data: kpiData, isLoading: kpiLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardKPIs
  });

  const { data: analyticsData, isLoading: analyticsLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalyticsData
  });

  if (kpiLoading || analyticsLoading) {
    return <div className="flex h-full items-center justify-center text-slate-400">Loading Dashboard Data...</div>;
  }

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Risk Score */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Global Risk Score</p>
              <h3 className="text-3xl font-bold text-white mt-2">{kpiData?.global_risk_score} <span className="text-sm font-normal text-slate-500">/ 100</span></h3>
            </div>
            <div className={`p-2 rounded-md ${kpiData?.global_risk_score && kpiData.global_risk_score > 70 ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
              <Activity size={20} />
            </div>
          </div>
        </div>

        {/* Active Disruptions */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Active Disruptions</p>
              <h3 className="text-3xl font-bold text-white mt-2">{kpiData?.active_disruptions}</h3>
            </div>
            <div className="p-2 rounded-md bg-orange-500/10 text-orange-500">
              <AlertTriangle size={20} />
            </div>
          </div>
        </div>

        {/* Capacity */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Supply Capacity</p>
              <h3 className="text-3xl font-bold text-white mt-2">{kpiData?.supply_capacity_pct}%</h3>
            </div>
            <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-500">
              <Droplet size={20} />
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Crude Price</p>
              <h3 className="text-3xl font-bold text-white mt-2">${kpiData?.average_price_usd}</h3>
            </div>
            <div className="p-2 rounded-md bg-blue-500/10 text-blue-500">
              <DollarSign size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Supply vs Demand */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Global Supply vs Demand (bpd)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData?.supply_demand}>
                <defs>
                  <linearGradient id="colorSupply" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" tick={{fill: '#64748b'}} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Area type="monotone" dataKey="supply_bpd" name="Supply" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSupply)" />
                <Area type="monotone" dataKey="demand_bpd" name="Demand" stroke="#f59e0b" fillOpacity={1} fill="url(#colorDemand)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Capacity by Region */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Operational Capacity by Region</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.capacity_by_region} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <YAxis dataKey="region" type="category" stroke="#64748b" width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }}
                  cursor={{fill: '#1e293b'}}
                />
                <Bar dataKey="capacity_pct" name="Capacity (%)" radius={[0, 4, 4, 0]}>
                  {
                    analyticsData?.capacity_by_region.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#3b82f6'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Timeline and Notifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TimelinePanel />
        <NotificationDrawer />
      </div>
    </div>
  );
};
