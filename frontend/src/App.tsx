import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './features/dashboard/DashboardView';
import { MapView } from './features/map/MapView';
import { ScenarioSimulator } from './features/simulations/ScenarioSimulator';
import { RecommendationPanel } from './features/recommendations/RecommendationPanel';

import { AnalyticsView } from './features/analytics/AnalyticsView';
import { AlertsView } from './features/alerts/AlertsView';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppShell />}>
            <Route index element={<DashboardView />} />
            <Route path="map" element={<MapView />} />
            <Route path="analytics" element={<AnalyticsView />} />
            <Route path="simulations" element={<ScenarioSimulator />} />
            <Route path="recommendations" element={<RecommendationPanel />} />
            <Route path="alerts" element={<AlertsView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
