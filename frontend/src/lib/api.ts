import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Setup React Query keys
export const queryKeys = {
  dashboard: ['dashboard'],
  map: ['map'],
  risk: ['risk'],
  analytics: ['analytics'],
  notifications: ['notifications'],
  timeline: ['timeline'],
};

// API Fetchers
export const fetchDashboardKPIs = async () => {
  const { data } = await apiClient.get('/dashboard/kpis');
  return data;
};

export const fetchMapData = async () => {
  const { data } = await apiClient.get('/map');
  return data;
};

export const fetchRiskData = async () => {
  const { data } = await apiClient.get('/risk');
  return data;
};

export const fetchAnalyticsData = async () => {
  const { data } = await apiClient.get('/analytics');
  return data;
};

export const fetchNotifications = async () => {
  const { data } = await apiClient.get('/notifications');
  return data;
};

export const fetchTimeline = async () => {
  const { data } = await apiClient.get('/timeline');
  return data;
};

export const fetchScenarios = async () => {
  const { data } = await apiClient.get('/scenarios/templates');
  return data;
};

export const fetchRecommendations = async () => {
  const { data } = await apiClient.get('/recommendations');
  return data;
};
