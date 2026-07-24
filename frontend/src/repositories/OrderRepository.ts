import { db } from "../db/indexedDB";
import type { Order } from "../types";
import { ProductRepository } from "./ProductRepository";

const mockOrders: Order[] = [
  { id: "ord-101", orderNo: "ORD-1001", customer: "Walk-in Customer", paymentMethod: "cash", status: "paid", total: 15998, createdAt: new Date().toISOString() },
];

export class OrderRepository {
  static async initSeed() {
    const orders = await db.getAll<Order>("orders");
    if (orders.length === 0) {
      for (const o of mockOrders) {
        await db.put("orders", o);
      }
    }
  }

  static async getAll(): Promise<Order[]> {
    await this.initSeed();
    const orders = await db.getAll<Order>("orders");
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static async create(payload: any): Promise<Order> {
    const { customerName, paymentMethod, items, subtotal, tax, total } = payload;
    
    // Decrement stock for all items
    if (items && Array.isArray(items)) {
      for (const item of items) {
        await ProductRepository.decrementStock(item.productId || item.id, item.quantity);
      }
    }

    const newOrder: Order = {
      id: "ord-" + Date.now().toString(),
      orderNo: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      customer: customerName || "Walk-in Customer",
      paymentMethod: paymentMethod || "cash",
      status: "paid",
      total: total || (subtotal + tax) || 0,
      createdAt: new Date().toISOString(),
    };

    return db.put("orders", newOrder);
  }
}
