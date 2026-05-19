"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDateShort } from "@/lib/utils";

interface RSVPResponse {
  _id: string;
  guestName: string;
  phone: string;
  attendanceStatus: string;
  guestsCount: number;
  message: string;
  createdAt: string;
}

interface RSVPStats {
  total: number;
  attending: number;
  notAttending: number;
  maybe: number;
  totalAttending: number;
}

export default function RSVPPage() {
  const params = useParams();
  const id = params.id as string;
  const [rsvps, setRsvps] = useState<RSVPResponse[]>([]);
  const [stats, setStats] = useState<RSVPStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    async function fetchRSVPs() {
      try {
        const res = await fetch(`/api/rsvp?invitationId=${id}`);
        const json = await res.json();
        if (json.success) {
          setRsvps(json.data.responses);
          setStats(json.data.stats);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    fetchRSVPs();
  }, [id]);

  const filtered = filter === "all"
    ? rsvps
    : rsvps.filter((r) => r.attendanceStatus === filter);

  const statusBadge = (status: string) => {
    const variants: Record<string, "success" | "danger" | "warning"> = {
      attending: "success",
      not_attending: "danger",
      maybe: "warning",
    };
    return (
      <Badge variant={variants[status] || "default"}>
        {status.replace("_", " ")}
      </Badge>
    );
  };

  const exportCSV = () => {
    const headers = ["Guest Name", "Phone", "Status", "Guests Count", "Message", "Submitted"];
    const rows = rsvps.map((r) => [
      r.guestName,
      r.phone,
      r.attendanceStatus.replace("_", " "),
      r.guestsCount,
      r.message.replace(/"/g, '""'),
      new Date(r.createdAt).toLocaleDateString(),
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvp-responses-${id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filterOptions = [
    { value: "all", label: "All" },
    { value: "attending", label: "Attending" },
    { value: "not_attending", label: "Not Attending" },
    { value: "maybe", label: "Maybe" },
  ];

  return (
    <div>
      <PageHeader
        title="RSVP Responses"
        description="View guest responses for this invitation"
        action={
          rsvps.length > 0 ? (
            <Button variant="outline" size="sm" onClick={exportCSV}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export CSV
            </Button>
          ) : undefined
        }
      />

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Card>
            <p className="text-sm text-muted">Total Responses</p>
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
          </Card>
          <Card>
            <p className="text-sm text-muted">Attending</p>
            <p className="text-2xl font-bold text-green-600">{stats.attending}</p>
          </Card>
          <Card>
            <p className="text-sm text-muted">Not Attending</p>
            <p className="text-2xl font-bold text-red-600">{stats.notAttending}</p>
          </Card>
          <Card>
            <p className="text-sm text-muted">Total Guests</p>
            <p className="text-2xl font-bold text-blue-600">{stats.totalAttending}</p>
          </Card>
        </div>
      )}

      {/* Filters */}
      {!loading && rsvps.length > 0 && (
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {filterOptions.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                filter === f.value
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:text-foreground hover:bg-surface"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <Card padding={false}>
        {loading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-muted/10 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {rsvps.length === 0
                ? "No responses yet"
                : "No matching responses"}
            </h2>
            <p className="text-sm text-muted max-w-sm">
              {rsvps.length === 0
                ? "Guest RSVPs will appear here once guests start responding."
                : "Try selecting a different filter."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-xs font-medium text-muted uppercase tracking-wider">
                    Guest Name
                  </th>
                  <th className="text-left p-4 text-xs font-medium text-muted uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="text-left p-4 text-xs font-medium text-muted uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-center p-4 text-xs font-medium text-muted uppercase tracking-wider">
                    Guests
                  </th>
                  <th className="text-left p-4 text-xs font-medium text-muted uppercase tracking-wider hidden md:table-cell">
                    Message
                  </th>
                  <th className="text-left p-4 text-xs font-medium text-muted uppercase tracking-wider hidden sm:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((rsvp) => (
                  <tr key={rsvp._id} className="hover:bg-surface/50 transition-colors">
                    <td className="p-4">
                      <p className="text-sm font-medium text-foreground">
                        {rsvp.guestName}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-muted">
                        {rsvp.phone || "—"}
                      </p>
                    </td>
                    <td className="p-4">
                      {statusBadge(rsvp.attendanceStatus)}
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm font-medium text-foreground">
                        {rsvp.guestsCount}
                      </span>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <p className="text-sm text-muted max-w-[200px] truncate">
                        {rsvp.message || "—"}
                      </p>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <p className="text-sm text-muted">
                        {formatDateShort(rsvp.createdAt)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
