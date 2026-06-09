import { randomUUID } from "crypto";
import { Order, Product, User } from "./types";

const now = () => new Date().toISOString();

export const users: User[] = [
  {
    id: "0f6ad1f2-2f44-4f1d-bf84-e2f0502225a9",
    name: "Alice Admin",
    email: "alice@example.com",
    password: "$2b$10$examplehashedpassword",
    status: "ACTIVE",
    roleId: "SUPER_ADMIN",
    createdAt: now(),
    updatedAt: now(),
  },
];

export const products: Product[] = [
  {
    id: "62d6d9b8-7b3a-4a2d-a2b2-f7c18f6f4faa",
    name: "Enterprise License",
    description: "Full admin panel license with premium support.",
    price: 499.99,
    stock: 120,
    status: "ACTIVE",
    createdAt: now(),
    updatedAt: now(),
  },
];

export const orders: Order[] = [
  {
    id: "c6f3940f-5104-4d7a-b6bb-7242c4a5ea4f",
    userId: "0f6ad1f2-2f44-4f1d-bf84-e2f0502225a9",
    status: "PENDING",
    totalAmount: 499.99,
    createdAt: now(),
    updatedAt: now(),
  },
];

export function createId() {
  return randomUUID();
}

export function currentTime() {
  return new Date().toISOString();
}
