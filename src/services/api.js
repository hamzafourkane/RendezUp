const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Helper to get authorization headers
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem('rendezup_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

/**
 * Generic request wrapper
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = getAuthHeaders();

  const response = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }
  return data;
}

// Authentication API
export const authAPI = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  getMe: () => request('/auth/me'),
  updateProfile: (profileData) =>
    request('/auth/updateprofile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
  getUsers: (role) => request(`/auth/users${role ? `?role=${role}` : ''}`),
};

// Appointments API
export const appointmentsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/appointments${query ? `?${query}` : ''}`);
  },
  getById: (id) => request(`/appointments/${id}`),
  create: (appointmentData) =>
    request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    }),
  updateStatus: (id, status) =>
    request(`/appointments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  delete: (id) =>
    request(`/appointments/${id}`, {
      method: 'DELETE',
    }),
};

// Services API
export const servicesAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/services${query ? `?${query}` : ''}`);
  },
  getById: (id) => request(`/services/${id}`),
  create: (serviceData) =>
    request('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    }),
  update: (id, serviceData) =>
    request(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    }),
  delete: (id) =>
    request(`/services/${id}`, {
      method: 'DELETE',
    }),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => request('/dashboard/stats'),
};

export default {
  auth: authAPI,
  appointments: appointmentsAPI,
  services: servicesAPI,
  dashboard: dashboardAPI,
};
