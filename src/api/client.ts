import axios from "axios";

// Base API URL; use VITE_API_URL when configured, otherwise default to backend v1 route
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

// Attach bearer token automatically to each request when present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  login: async (email: string, password: string) => (await apiClient.post("/auth/login", { email, password })).data,
  logout: async () => (await apiClient.post("/auth/logout")).data,
  me: async () => (await apiClient.get("/auth/me")).data,
};

// Basic CRUD Service Generator for professional scalability
export const createService = <T>(endpoint: string) => ({
  getAll: async () => (await apiClient.get<T[]>(endpoint)).data,
  getById: async (id: string) => (await apiClient.get<T>(`${endpoint}/${id}`)).data,
  create: async (data: Partial<T>) => (await apiClient.post<T>(endpoint, data)).data,
  update: async (id: string, data: Partial<T>) => (await apiClient.patch<T>(`${endpoint}/${id}`, data)).data,
  delete: async (id: string) => (await apiClient.delete<void>(`${endpoint}/${id}`)).data,
});
