import { NextResponse } from "next/server";
import { createOrder, listOrders } from "../../../lib/orderController";

export async function GET() {
  return NextResponse.json({ orders: listOrders() });
}

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload.userId || payload.totalAmount == null) {
    return NextResponse.json(
      { error: "userId and totalAmount are required" },
      { status: 400 }
    );
  }

  const order = createOrder(payload);
  return NextResponse.json({ order }, { status: 201 });
}
