import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { Building2, Users, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

async function getWaitlistEntries(adminKey: string) {
  const envKey = process.env.ADMIN_KEY;
  if (!envKey || adminKey !== envKey) return null;

  return prisma.waitlistEntry.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;

  if (!key) {
    redirect("/");
  }

  const entries = await getWaitlistEntries(key);

  if (entries === null) {
    // Wrong key — don't reveal that the page exists
    redirect("/");
  }

  // Check origin header to build export URL safely
  const headersList = await headers();
  const host = headersList.get("host") ?? "localhost:3000";
  const proto = process.env.NODE_ENV === "production" ? "https" : "http";
  const exportUrl = `${proto}://${host}/api/waitlist/export?key=${encodeURIComponent(key)}`;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">PropFlow Admin</h1>
              <p className="text-sm text-muted-foreground">Waitlist entries</p>
            </div>
          </div>
          <a
            href={exportUrl}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
          >
            <Download className="h-4 w-4" />
            Export CSV
          </a>
        </div>

        {/* Stats card */}
        <div className="bg-card border rounded-2xl p-6 mb-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-3xl font-semibold">{entries.length}</p>
            <p className="text-sm text-muted-foreground">Total signups</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border rounded-2xl overflow-hidden">
          {entries.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              No signups yet.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/40">
                <tr>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">
                    #
                  </th>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">
                    Email
                  </th>
                  <th className="text-left px-5 py-3 font-medium text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => (
                  <tr key={entry.id} className="border-b last:border-0 hover:bg-muted/20">
                    <td className="px-5 py-3 text-muted-foreground">{i + 1}</td>
                    <td className="px-5 py-3">{entry.name ?? "—"}</td>
                    <td className="px-5 py-3 font-mono text-xs">{entry.email}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {new Date(entry.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
