import axios from "axios";
import type {
  DashboardSummary,
  InventoryAlert,
  Order,
  Product,
  User,
} from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pos-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (email: string, password: string): Promise<User> => {
    const { data } = await api.post("/auth/login", { email, password });

    if (data?.token) {
      localStorage.setItem("pos-token", data.token);
    }

    return {
      ...data.user,
      token: data.token,
    };
  },

  signup: async (payload: {
    name: string;
    email: string;
    password: string;
    role: string;
    storeId: string;
  }): Promise<User> => {
    const { data } = await api.post("/auth/signup", payload);
    return data;
  },

  logout: () => {
    localStorage.removeItem("pos-token");
  },
};

export const dashboardApi = {
  getSummary: async (): Promise<DashboardSummary> => {
    const { data } = await api.get("/dashboard/summary");
    return data;
  },
};

export const productApi = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await api.get("/products");
    return data;
  },

  search: async (query: string): Promise<Product[]> => {
    const { data } = await api.get(
      `/products/search?q=${encodeURIComponent(query)}`,
    );
    return data;
  },

  create: async (payload: Omit<Product, "id">): Promise<Product> => {
    const { data } = await api.post("/products", payload);
    return data;
  },

  getById: async (id: string): Promise<Product> => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  update: async (id: string, payload: Partial<Product>): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, payload);
    return data.product || data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

export const orderApi = {
  create: async (payload: unknown) => {
    const { data } = await api.post("/orders", payload);
    return data;
  },

  getAll: async (): Promise<Order[]> => {
    const { data } = await api.get("/orders");
    return data;
  },
};

export const inventoryApi = {
  getAlerts: async (): Promise<InventoryAlert[]> => {
    const { data } = await api.get("/inventory/alerts");
    return data;
  },
};
