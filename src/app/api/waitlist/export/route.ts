import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key");
  const envKey = process.env.ADMIN_KEY;

  if (!envKey || key !== envKey) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const entries = await prisma.waitlistEntry.findMany({
    orderBy: { createdAt: "asc" },
  });

  const lines = [
    "name,email,joined_at",
    ...entries.map(
      (e) =>
        `"${(e.name ?? "").replace(/"/g, '""')}","${e.email}","${e.createdAt.toISOString()}"`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="propflow-waitlist-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
