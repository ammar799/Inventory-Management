import { db } from "../db/indexedDB";
import type { User } from "../types";

export class UserRepository {
  static async initSeed() {
    const users = await db.getAll<any>("users");
    if (users.length === 0) {
      // Default admin user
      await db.put("users", {
        id: "usr-admin-01",
        name: "Admin User",
        email: "admin@store.com",
        password: "password123", // Storing in plaintext for frontend mock demo only
        role: "admin",
        storeId: "store-1"
      });
    }
  }

  static async findByEmail(email: string): Promise<any | undefined> {
    await this.initSeed();
    const users = await db.getAll<any>("users");
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  static async getById(id: string): Promise<User | undefined> {
    const user = await db.get<any>("users", id);
    if (!user) return undefined;
    const { password, ...safeUser } = user;
    return safeUser as User;
  }

  static async create(payload: any): Promise<User> {
    await this.initSeed();
    const existing = await this.findByEmail(payload.email);
    if (existing) throw new Error("User with this email already exists");

    const newUser = {
      id: "usr-" + Date.now().toString(),
      name: payload.name,
      email: payload.email.toLowerCase(),
      password: payload.password, // Plain text for local demo
      role: payload.role || "cashier",
      storeId: payload.storeId || "store-1",
    };

    await db.put("users", newUser);
    const { password, ...safeUser } = newUser;
    return safeUser as User;
  }
}
