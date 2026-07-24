import { db } from "../db/indexedDB";
import type { Product } from "../types";

// Initial seed data if db is empty
const initialSeedProducts: Product[] = [
  { id: "p-1", sku: "SKU-LOG-01", name: "Logitech MX Master 3S Mouse", category: "Peripherals", barcode: "8901001", price: 8999, stock: 24, taxRate: 18, discountPercent: 5 },
  { id: "p-2", sku: "SKU-KBD-02", name: "Keychron K2 Mechanical Keyboard", category: "Peripherals", barcode: "8901002", price: 6999, stock: 15, taxRate: 18, discountPercent: 0 },
  { id: "p-3", sku: "SKU-MON-03", name: "Dell UltraSharp 27\" 4K Monitor", category: "Monitors", barcode: "8901003", price: 34999, stock: 8, taxRate: 18, discountPercent: 10 },
  { id: "p-4", sku: "SKU-AUD-04", name: "Sony WH-1000XM5 Headphones", category: "Audio", barcode: "8901004", price: 29990, stock: 12, taxRate: 18, discountPercent: 5 },
];

export class ProductRepository {
  static async initSeed() {
    const products = await db.getAll<Product>("products");
    if (products.length === 0) {
      for (const p of initialSeedProducts) {
        await db.put("products", p);
      }
    }
  }

  static async getAll(): Promise<Product[]> {
    await this.initSeed();
    const products = await db.getAll<Product>("products");
    return products.sort((a, b) => b.id.localeCompare(a.id));
  }

  static async getById(id: string): Promise<Product | undefined> {
    return db.get<Product>("products", id);
  }

  static async create(product: Omit<Product, "id">): Promise<Product> {
    const newProduct: Product = {
      ...product,
      id: "p-" + Date.now().toString(),
    };
    return db.put("products", newProduct);
  }

  static async update(id: string, productUpdate: Partial<Product>): Promise<Product> {
    const existing = await this.getById(id);
    if (!existing) throw new Error("Product not found");
    const updated = { ...existing, ...productUpdate };
    return db.put("products", updated);
  }

  static async delete(id: string): Promise<void> {
    return db.delete("products", id);
  }

  static async decrementStock(id: string, quantity: number): Promise<void> {
    const existing = await this.getById(id);
    if (existing) {
      existing.stock = Math.max(0, existing.stock - quantity);
      await db.put("products", existing);
    }
  }
}
