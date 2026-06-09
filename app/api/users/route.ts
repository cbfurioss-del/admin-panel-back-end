import { NextResponse } from "next/server";
import { createUser, listUsers } from "../../../lib/userController";

export async function GET() {
  return NextResponse.json({ users: listUsers() });
}

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload.name || !payload.email || !payload.password) {
    return NextResponse.json(
      { error: "name, email, and password are required" },
      { status: 400 }
    );
  }

  const user = createUser(payload);
  return NextResponse.json({ user }, { status: 201 });
}
