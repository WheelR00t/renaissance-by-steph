const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Configuration axios-like pour les requêtes
class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('auth_token');
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Erreur réseau' }));
        throw new Error(error.message || `Erreur ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  }

  // Méthodes HTTP
  get(endpoint: string) {
    return this.request(endpoint);
  }

  post(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  put(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  delete(endpoint: string) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }

  // Upload de fichiers
  upload(endpoint: string, formData: FormData) {
    return this.request(endpoint, {
      method: 'POST',
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      body: formData,
    });
  }

  // Gestion du token
  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }
}

export const api = new ApiClient(API_BASE_URL);

// Services API spécialisés
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (userData: any) =>
    api.post('/auth/register', userData),
  
  getProfile: () =>
    api.get('/auth/profile'),
  
  updateProfile: (userData: any) =>
    api.put('/auth/profile', userData),
};

export const servicesAPI = {
  getAll: () =>
    api.get('/services'),
  
  getBySlug: (slug: string) =>
    api.get(`/services/${slug}`),
  
  // Admin routes
  getAllAdmin: () =>
    api.get('/services/admin/all'),
  
  create: (serviceData: any) =>
    api.post('/services/admin', serviceData),
  
  update: (id: string, serviceData: any) =>
    api.put(`/services/admin/${id}`, serviceData),
  
  delete: (id: string) =>
    api.delete(`/services/admin/${id}`),
  
  uploadImage: (id: string, formData: FormData) =>
    api.upload(`/services/admin/${id}/upload`, formData),
};

export const appointmentsAPI = {
  getAvailableSlots: (serviceId: string, date: string) =>
    api.get(`/appointments/available-slots/${serviceId}?date=${date}`),
  
  create: (appointmentData: any) =>
    api.post('/appointments', appointmentData),
  
  getMyAppointments: () =>
    api.get('/appointments/my-appointments'),
  
  // Admin routes
  getAllAdmin: (params?: any) =>
    api.get(`/appointments/admin/all${params ? `?${new URLSearchParams(params)}` : ''}`),
  
  updateStatus: (id: string, status: string, adminNotes?: string) =>
    api.put(`/appointments/admin/${id}/status`, { status, adminNotes }),
};

export const blogAPI = {
  getAll: (params?: any) =>
    api.get(`/blog${params ? `?${new URLSearchParams(params)}` : ''}`),
  
  getBySlug: (slug: string) =>
    api.get(`/blog/${slug}`),
  
  // Admin routes
  getAllAdmin: (params?: any) =>
    api.get(`/blog/admin/all${params ? `?${new URLSearchParams(params)}` : ''}`),
  
  create: (postData: any) =>
    api.post('/blog/admin', postData),
  
  update: (id: string, postData: any) =>
    api.put(`/blog/admin/${id}`, postData),
  
  delete: (id: string) =>
    api.delete(`/blog/admin/${id}`),
  
  uploadImage: (formData: FormData) =>
    api.upload('/blog/admin/upload-image', formData),
};

export const contactAPI = {
  send: (messageData: any) =>
    api.post('/contact', messageData),
  
  // Admin routes
  getAllAdmin: (params?: any) =>
    api.get(`/contact/admin/all${params ? `?${new URLSearchParams(params)}` : ''}`),
  
  markAsRead: (id: string) =>
    api.put(`/contact/admin/${id}/read`, {}),
  
  reply: (id: string, replyContent: string) =>
    api.post(`/contact/admin/${id}/reply`, { replyContent }),
};