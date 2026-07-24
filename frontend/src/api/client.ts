import { UserRepository } from "../repositories/UserRepository";
import { ProductRepository } from "../repositories/ProductRepository";
import { OrderRepository } from "../repositories/OrderRepository";
import type { DashboardSummary, InventoryAlert, Order, Product, User } from "../types";

// Simulate network latency (300ms)
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export const authApi = {
  login: async (email: string, password: string): Promise<User> => {
    await delay();
    const user = await UserRepository.findByEmail(email);
    if (!user || user.password !== password) {
      throw new Error("Invalid email or password");
    }
    const { password: _, ...safeUser } = user;
    
    // Simulate token for persistence
    const token = `fake-jwt-token-${safeUser.id}`;
    localStorage.setItem("session_token", token);
    localStorage.setItem("session_user_id", safeUser.id);
    
    return { ...safeUser, token };
  },

  signup: async (payload: { name: string; email: string; password: string; role: string; storeId: string; }): Promise<User> => {
    await delay();
    const user = await UserRepository.create(payload);
    
    const token = `fake-jwt-token-${user.id}`;
    localStorage.setItem("session_token", token);
    localStorage.setItem("session_user_id", user.id);
    
    return { ...user, token };
  },

  logout: async (): Promise<void> => {
    await delay(100);
    localStorage.removeItem("session_token");
    localStorage.removeItem("session_user_id");
  },

  getMe: async (): Promise<User> => {
    await delay();
    const token = localStorage.getItem("session_token");
    const userId = localStorage.getItem("session_user_id");
    if (!token || !userId) {
      throw new Error("Not logged in");
    }
    const user = await UserRepository.getById(userId);
    if (!user) throw new Error("User not found");
    return { ...user, token };
  },
};

export const dashboardApi = {
  getSummary: async (): Promise<DashboardSummary> => {
    await delay();
    const orders = await OrderRepository.getAll();
    const products = await ProductRepository.getAll();
    
    const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = orders.length;
    const lowStockCount = products.filter(p => p.stock <= 10).length;
    
    return {
      totalSales,
      totalOrders,
      lowStockCount,
      activeCashiers: 1, // Simulated active session count
    };
  },
};

export const productApi = {
  getAll: async (
    page?: number,
    limit?: number,
    category?: string
  ): Promise<Product[] | { products: Product[]; page: number; totalPages: number; totalItems: number }> => {
    await delay();
    let products = await ProductRepository.getAll();
    
    if (category && category !== "All") {
      products = products.filter(p => p.category === category);
    }
    
    if (page && limit) {
      const startIndex = (page - 1) * limit;
      const paginated = products.slice(startIndex, startIndex + limit);
      return {
        products: paginated,
        page,
        totalPages: Math.ceil(products.length / limit) || 1,
        totalItems: products.length,
      };
    }
    
    return products;
  },

  search: async (query: string): Promise<Product[]> => {
    await delay();
    const products = await ProductRepository.getAll();
    const q = query.toLowerCase().trim();
    if (!q) return products;
    return products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.sku.toLowerCase().includes(q) || 
      p.category?.toLowerCase().includes(q)
    );
  },

  create: async (payload: Omit<Product, "id">): Promise<Product> => {
    await delay();
    return ProductRepository.create(payload);
  },

  getById: async (id: string): Promise<Product> => {
    await delay();
    const product = await ProductRepository.getById(id);
    if (!product) throw new Error("Product not found");
    return product;
  },

  update: async (id: string, payload: Partial<Product>): Promise<Product> => {
    await delay();
    return ProductRepository.update(id, payload);
  },

  delete: async (id: string): Promise<void> => {
    await delay();
    return ProductRepository.delete(id);
  },
};

export const orderApi = {
  create: async (payload: any) => {
    await delay();
    return OrderRepository.create(payload);
  },

  getAll: async (
    page?: number,
    limit?: number
  ): Promise<Order[] | { orders: Order[]; page: number; totalPages: number; totalItems: number }> => {
    await delay();
    const orders = await OrderRepository.getAll();
    
    if (page && limit) {
      const startIndex = (page - 1) * limit;
      const paginated = orders.slice(startIndex, startIndex + limit);
      return {
        orders: paginated,
        page,
        totalPages: Math.ceil(orders.length / limit) || 1,
        totalItems: orders.length,
      };
    }
    
    return orders;
  },
};

export const inventoryApi = {
  getAlerts: async (): Promise<InventoryAlert[]> => {
    await delay();
    const products = await ProductRepository.getAll();
    return products
      .filter(p => p.stock <= 10)
      .map(p => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        stock: p.stock,
        reorderPoint: 10
      }));
  },
};
