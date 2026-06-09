import { orders, createId, currentTime } from "./store";
import { Order, OrderStatus } from "./types";

export function listOrders() {
  return orders;
}

export function getOrder(id: string) {
  return orders.find((order) => order.id === id) ?? null;
}

export function createOrder(data: Partial<Order>) {
  const newOrder: Order = {
    id: createId(),
    userId: data.userId ?? "",
    status: data.status ?? "PENDING",
    totalAmount: data.totalAmount ?? 0,
    createdAt: currentTime(),
    updatedAt: currentTime(),
  };

  orders.push(newOrder);
  return newOrder;
}

export function updateOrder(id: string, data: Partial<Order>) {
  const order = orders.find((item) => item.id === id);
  if (!order) {
    return null;
  }

  order.userId = data.userId ?? order.userId;
  order.status = (data.status as OrderStatus) ?? order.status;
  order.totalAmount = data.totalAmount ?? order.totalAmount;
  order.updatedAt = currentTime();

  return order;
}

export function deleteOrder(id: string) {
  const index = orders.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  orders.splice(index, 1);
  return true;
}
