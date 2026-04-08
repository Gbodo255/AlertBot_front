import axios from "axios";

// Standard production-ready Axios client with base configuration
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor for JWT tokens (ready for next Auth steps)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Basic CRUD Service Generator for professional scalability
export const createService = <T>(endpoint: string) => ({
  getAll: async () => (await apiClient.get<T[]>(endpoint)).data,
  getById: async (id: string) => (await apiClient.get<T>(`${endpoint}/${id}`)).data,
  create: async (data: Partial<T>) => (await apiClient.post<T>(endpoint, data)).data,
  update: async (id: string, data: Partial<T>) => (await apiClient.patch<T>(`${endpoint}/${id}`, data)).data,
  delete: async (id: string) => (await apiClient.delete<void>(`${endpoint}/${id}`)).data,
});
