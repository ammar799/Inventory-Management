export type Role = "cashier" | "manager" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  storeId: string;
  token?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  barcode: string;
  basePrice: number;
  stock: number;
  taxRate: number;
  discountPercent?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface DashboardSummary {
  totalSales: number;
  totalOrders: number;
  lowStockCount: number;
  activeCashiers: number;
}

export interface Order {
  id: string;
  orderNo: string;
  createdAt: string;
  customer: string;
  paymentMethod: "cash" | "card" | "wallet";
  total: number;
  status: "paid" | "pending" | "refunded";
}

export interface InventoryAlert {
  id: string;
  sku: string;
  name: string;
  stock: number;
  reorderPoint: number;
}
