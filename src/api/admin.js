import API from './axios';

export const adminAPI = {
  getUsers:     ()    => API.get('/api/admin/users'),
  getUserById:  (id)  => API.get(`/api/admin/users/${id}`),
  deleteUser:   (id)  => API.delete(`/api/admin/users/${id}`),
  getAllTasks:   (params) => API.get('/api/admin/tasks', { params }),
};
