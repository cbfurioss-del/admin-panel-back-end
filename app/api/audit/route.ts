import { NextResponse } from "next/server";

const mockAuditLogs = [
  {
    id: "1e831e2d-2d5b-4a82-9f64-0fb8ba1f7f0a",
    action: "USER_CREATED",
    entityType: "User",
    entityId: "0f6ad1f2-2f44-4f1d-bf84-e2f0502225a9",
    before: null,
    after: { name: "Alice Admin", email: "alice@example.com" },
    actorId: "0f6ad1f2-2f44-4f1d-bf84-e2f0502225a9",
    createdAt: new Date().toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({ auditLogs: mockAuditLogs });
}
