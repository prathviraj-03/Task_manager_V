import API from './axios';

export const taskAPI = {
  getAll:       (params)    => API.get('/api/tasks', { params }),
  getById:      (id)        => API.get(`/api/tasks/${id}`),
  create:       (data)      => API.post('/api/tasks', data),
  update:       (id, data)  => API.put(`/api/tasks/${id}`, data),
  remove:       (id)        => API.delete(`/api/tasks/${id}`),
};