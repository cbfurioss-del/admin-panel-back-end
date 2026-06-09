import { NextResponse } from "next/server";
import { createProduct, listProducts } from "../../../lib/productController";

export async function GET() {
  return NextResponse.json({ products: listProducts() });
}

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload.name || payload.price == null || payload.stock == null) {
    return NextResponse.json(
      { error: "name, price, and stock are required" },
      { status: 400 }
    );
  }

  const product = createProduct(payload);
  return NextResponse.json({ product }, { status: 201 });
}
