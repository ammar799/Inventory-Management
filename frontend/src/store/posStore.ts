import { create } from "zustand";
import type { CartItem, Product } from "../types";
import { calcItemPrice } from "../utils/money";

type PaymentMethod = "cash" | "card" | "wallet";

interface PosState {
  cart: CartItem[];
  paymentMethod: PaymentMethod;
  customerName: string;
  setCustomerName: (name: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clearCart: () => void;
  subtotal: () => number;
  taxTotal: () => number;
  grandTotal: () => number;
}

export const usePosStore = create<PosState>((set, get) => ({
  cart: [],
  paymentMethod: "cash",
  customerName: "Walk-in Customer",

  setCustomerName: (name) => set({ customerName: name }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),

  addToCart: (product) =>
    set((state) => {
      const found = state.cart.find((item) => item.id === product.id);
      if (found) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  increment: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),

  decrement: (id) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () =>
    set({
      cart: [],
      paymentMethod: "cash",
      customerName: "Walk-in Customer",
    }),

  subtotal: () =>
    get().cart.reduce(
      (acc, item) =>
        acc + calcItemPrice(item.basePrice, item.quantity, item.discountPercent),
      0,
    ),

  taxTotal: () =>
    get().cart.reduce((acc, item) => {
      const discounted = calcItemPrice(
        item.basePrice,
        item.quantity,
        item.discountPercent,
      );
      return acc + discounted * (item.taxRate / 100);
    }, 0),

  grandTotal: () => get().subtotal() + get().taxTotal(),
}));
