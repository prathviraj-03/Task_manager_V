import API from './axios';

export const statsAPI = {
  getMyStats:   () => API.get('/api/stats/me'),
  getOverview:  () => API.get('/api/stats/overview'),
};
