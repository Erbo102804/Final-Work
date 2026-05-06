import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

export const getUsers    = () => api.get('/users');
export const createUser  = (data) => api.post('/users', data);
export const updateUser  = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser  = (id) => api.delete(`/users/${id}`);
export const getPosts    = () => api.get('/posts');
export const getComments = () => api.get('/comments');

export default api;
