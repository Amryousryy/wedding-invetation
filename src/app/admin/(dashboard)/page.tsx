"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Invitation, DashboardStats } from "@/types/invitation";
import { formatDate } from "@/lib/utils";

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/invitations");
        const json = await res.json();
        if (json.success) {
          setInvitations(json.data);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const stats: DashboardStats = {
    totalInvitations: invitations.length,
    publishedInvitations: invitations.filter((i) => i.status === "published").length,
    draftInvitations: invitations.filter((i) => i.status === "draft").length,
    totalRSVPs: 0,
  };

  const latestInvitations = invitations.slice(0, 5);

  const statCards = [
    {
      label: "Total Invitations",
      value: stats.totalInvitations,
      href: "/admin/invitations",
      color: "text-primary",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "Published",
      value: stats.publishedInvitations,
      href: "/admin/invitations",
      color: "text-green-600",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Drafts",
      value: stats.draftInvitations,
      href: "/admin/invitations",
      color: "text-amber-600",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      label: "Total RSVPs",
      value: stats.totalRSVPs,
      href: "/admin/invitations",
      color: "text-blue-600",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome{session?.user?.email ? `, ${session.user.email}` : ""}
        </h1>
        <p className="text-muted text-sm mt-1">
          Manage your wedding invitations from here.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted">{stat.label}</p>
                <span className="text-muted/40">{stat.icon}</span>
              </div>
              {loading ? (
                <div className="h-9 w-16 bg-muted/20 rounded mt-1 animate-pulse" />
              ) : (
                <p className={`text-3xl font-bold mt-1 ${stat.color}`}>
                  {stat.value}
                </p>
              )}
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick action */}
      <div className="mb-8">
        <Link href="/admin/invitations/new">
          <Button
            size="lg"
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            }
          >
            Create New Invitation
          </Button>
        </Link>
      </div>

      {/* Latest Invitations */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">
            Latest Invitations
          </h2>
          <Link
            href="/admin/invitations"
            className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-muted/10 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : latestInvitations.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-muted mb-3">
              No invitations yet. Create your first one!
            </p>
            <Link href="/admin/invitations/new">
              <Button size="sm">Create Invitation</Button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {latestInvitations.map((inv) => (
              <Link
                key={inv._id}
                href={`/admin/invitations/${inv._id}/edit`}
                className="flex items-center justify-between py-3 hover:bg-surface/50 -mx-6 px-6 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {inv.groomName} & {inv.brideName}
                  </p>
                  <p className="text-xs text-muted truncate">
                    {inv.eventDate
                      ? formatDate(inv.eventDate)
                      : "No date set"}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <Badge
                    variant={inv.status === "published" ? "success" : "warning"}
                  >
                    {inv.status}
                  </Badge>
                  <Badge variant="info">{inv.occasionType}</Badge>
                  {inv.views !== undefined && (
                    <span className="text-xs text-muted flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {inv.views}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
