import axios from "axios";
import type {
  DashboardSummary,
  InventoryAlert,
  Order,
  Product,
  User,
} from "../types";

const api = axios.create({
  // baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const demoProducts: Product[] = [
  {
    id: "1",
    sku: "SKU-101",
    name: "Wireless Mouse",
    category: "Accessories",
    barcode: "890100000001",
    price: 799,
    stock: 18,
    taxRate: 18,
    discountPercent: 5,
  },
  {
    id: "2",
    sku: "SKU-102",
    name: "USB Keyboard",
    category: "Accessories",
    barcode: "890100000002",
    price: 1199,
    stock: 10,
    taxRate: 18,
  },
  {
    id: "3",
    sku: "SKU-103",
    name: "Notebook A5",
    category: "Stationery",
    barcode: "890100000003",
    price: 99,
    stock: 80,
    taxRate: 5,
  },
  {
    id: "4",
    sku: "SKU-104",
    name: "POS Receipt Roll",
    category: "Store Ops",
    barcode: "890100000004",
    price: 55,
    stock: 7,
    taxRate: 5,
  },
];

const demoOrders: Order[] = [
  {
    id: "o1",
    orderNo: "ORD-2001",
    createdAt: new Date().toISOString(),
    customer: "Walk-in Customer",
    paymentMethod: "card",
    total: 2450,
    status: "paid",
  },
  {
    id: "o2",
    orderNo: "ORD-2002",
    createdAt: new Date().toISOString(),
    customer: "Amit Shah",
    paymentMethod: "cash",
    total: 899,
    status: "paid",
  },
];

const demoSummary: DashboardSummary = {
  totalSales: 152430,
  totalOrders: 189,
  lowStockCount: 6,
  activeCashiers: 4,
};

const demoAlerts: InventoryAlert[] = [
  {
    id: "a1",
    sku: "SKU-104",
    name: "POS Receipt Roll",
    stock: 7,
    reorderPoint: 15,
  },
  {
    id: "a2",
    sku: "SKU-120",
    name: "Thermal Labels",
    stock: 4,
    reorderPoint: 12,
  },
];

export const authApi = {
  login: async (email: string, password: string): Promise<User> => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      return data;
    } catch {
      return {
        id: "u1",
        name: email.includes("admin")
          ? "System Admin"
          : email.includes("manager")
            ? "Inventory Manager"
            : "Cashier User",
        email,
        role: email.includes("admin")
          ? "admin"
          : email.includes("manager")
            ? "manager"
            : "cashier",
        storeId: "store-1",
        token: "demo-token",
      };
    }
  },
};

export const dashboardApi = {
  getSummary: async (): Promise<DashboardSummary> => {
    try {
      const { data } = await api.get("/dashboard/summary");
      return data;
    } catch {
      return demoSummary;
    }
  },
};

export const productApi = {
  getAll: async (): Promise<Product[]> => {
    try {
      const { data } = await api.get("/products");
      return data;
    } catch {
      return demoProducts;
    }
  },
  search: async (query: string): Promise<Product[]> => {
    try {
      const { data } = await api.get(`/products/search?q=${query}`);
      return data;
    } catch {
      return demoProducts.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.barcode.includes(query) ||
          item.sku.toLowerCase().includes(query.toLowerCase()),
      );
    }
  },
};

export const orderApi = {
  create: async (payload: unknown) => {
    try {
      const { data } = await api.post("/orders", payload);
      return data;
    } catch {
      return {
        success: true,
        orderNo: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      };
    }
  },
  getAll: async (): Promise<Order[]> => {
    try {
      const { data } = await api.get("/orders");
      return data;
    } catch {
      return demoOrders;
    }
  },
};

export const inventoryApi = {
  getAlerts: async (): Promise<InventoryAlert[]> => {
    try {
      const { data } = await api.get("/inventory/alerts");
      return data;
    } catch {
      return demoAlerts;
    }
  },
};
