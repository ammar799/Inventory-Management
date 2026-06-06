import axios from "axios";
import type {
  DashboardSummary,
  InventoryAlert,
  Order,
  Product,
  User,
} from "../types";

const api = axios.create({
  baseURL: "http://localhost:5000/api", //import.meta.env.VITE_API_URL ||
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const raw = sessionStorage.getItem("pos-auth");
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      const token = parsed?.state?.user?.token;
      if (token) config.headers["Authorization"] = `Bearer ${token}`;
    } catch (_) {}
  }
  return config;
});

export const authApi = {
  login: async (email: string, password: string): Promise<User> => {
    const { data } = await api.post("/auth/login", { email, password });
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
    return {
      ...data.user,
      token: data.token,
    };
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
