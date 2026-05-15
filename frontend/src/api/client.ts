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
