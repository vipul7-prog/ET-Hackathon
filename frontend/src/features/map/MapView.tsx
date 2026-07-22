import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMapData } from '../../lib/api';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { Ship, Anchor, CloudLightning, AlertTriangle } from 'lucide-react';

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export const MapView: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['map'],
    queryFn: fetchMapData,
    refetchInterval: 10000, // Refresh every 10s for the live effect
  });

  if (isLoading) {
    return <div className="flex h-full items-center justify-center text-slate-400">Loading Global Map...</div>;
  }

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-lg">
        <div>
          <h2 className="text-xl font-bold text-white">Live Operations Map</h2>
          <p className="text-sm text-slate-400">Real-time asset tracking and disruption monitoring</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500" /> <span className="text-sm text-slate-300">Vessels</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /> <span className="text-sm text-slate-300">Ports</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500" /> <span className="text-sm text-slate-300">Weather</span></div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /> <span className="text-sm text-slate-300">Conflicts</span></div>
        </div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden relative">
        <ComposableMap projection="geoMercator" projectionConfig={{ scale: 140 }}>
          <Geographies geography={geoUrl}>
            {({ geographies }: { geographies: any[] }) =>
              geographies.map((geo: any) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#1e293b"
                  stroke="#334155"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#334155", outline: "none" },
                    pressed: { fill: "#475569", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Render Ports */}
          {data?.ports?.map((port: any) => (
            <Marker key={port.id} coordinates={port.coordinates}>
              <circle r={4} fill="#10b981" />
              <Anchor size={12} className="text-emerald-300 -ml-1.5 -mt-1.5 opacity-0 hover:opacity-100 transition-opacity" />
            </Marker>
          ))}

          {/* Render Ships */}
          {data?.ships?.map((ship: any) => (
            <Marker key={ship.id} coordinates={ship.current_coordinates}>
              <circle r={3} fill="#3b82f6" />
              <Ship size={14} className="text-blue-300 -ml-1.5 -mt-1.5 absolute" />
            </Marker>
          ))}

          {/* Render Weather Alerts */}
          {data?.weather_alerts?.map((weather: any) => (
            <Marker key={weather.id} coordinates={weather.coordinates}>
              <circle r={8} fill="rgba(249, 115, 22, 0.4)" stroke="#f97316" strokeWidth={1} />
              <CloudLightning size={16} className="text-orange-400 -ml-2 -mt-2" />
            </Marker>
          ))}

          {/* Render Conflicts */}
          {data?.conflicts?.map((conflict: any) => (
            <Marker key={conflict.id} coordinates={conflict.coordinates}>
              <circle r={12} fill="rgba(239, 68, 68, 0.3)" stroke="#ef4444" strokeWidth={1.5} />
              <AlertTriangle size={18} className="text-red-500 -ml-[9px] -mt-[9px]" />
            </Marker>
          ))}
        </ComposableMap>
      </div>
    </div>
  );
};
