"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { PageHeader } from "@/components/admin/PageHeader";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { Invitation } from "@/types/invitation";
import { formatDate, getPublicUrl } from "@/lib/utils";

export default function InvitationsList() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [occasionFilter, setOccasionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInvitations() {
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
    fetchInvitations();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/invitations/${deleteTarget}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setInvitations((prev) => prev.filter((i) => i._id !== deleteTarget));
      }
    } catch {
      // silent
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handlePublishToggle = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/invitations/${id}/publish`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (json.success) {
        setInvitations((prev) =>
          prev.map((i) =>
            i._id === id
              ? { ...i, status: newStatus as "draft" | "published" }
              : i
          )
        );
      }
    } catch {
      // silent
    }
  };

  const handleCopyLink = (slug: string) => {
    navigator.clipboard.writeText(getPublicUrl(slug));
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const filtered = useMemo(() => {
    let result = [...invitations];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.groomName.toLowerCase().includes(q) ||
          i.brideName.toLowerCase().includes(q) ||
          i.slug.toLowerCase().includes(q) ||
          i.venueName.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((i) => i.status === statusFilter);
    }

    // Occasion filter
    if (occasionFilter !== "all") {
      result = result.filter((i) => i.occasionType === occasionFilter);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "event":
          const aDate = a.eventDate ? new Date(a.eventDate).getTime() : 0;
          const bDate = b.eventDate ? new Date(b.eventDate).getTime() : 0;
          return aDate - bDate;
        case "newest":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return result;
  }, [invitations, search, statusFilter, occasionFilter, sortBy]);

  const occasionBadgeVariant = (type: string) => {
    const variants: Record<string, "info" | "default" | "warning"> = {
      wedding: "info",
      engagement: "warning",
      "katb-ketab": "default",
    };
    return variants[type] || "default";
  };

  return (
    <div>
      <PageHeader
        title="Invitations"
        description="Manage all your wedding invitations"
        action={
          <Link href="/admin/invitations/new">
            <Button
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              }
            >
              New Invitation
            </Button>
          </Link>
        }
      />

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Input
          placeholder="Search by couple, slug, or venue..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          options={[
            { value: "all", label: "All Status" },
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
          ]}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        />
        <Select
          options={[
            { value: "all", label: "All Types" },
            { value: "wedding", label: "Wedding" },
            { value: "engagement", label: "Engagement" },
            { value: "katb-ketab", label: "Katb Ketab" },
          ]}
          value={occasionFilter}
          onChange={(e) => setOccasionFilter(e.target.value)}
        />
        <Select
          options={[
            { value: "newest", label: "Newest First" },
            { value: "oldest", label: "Oldest First" },
            { value: "event", label: "Event Date" },
          ]}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        />
      </div>

      {/* Results count */}
      {!loading && (
        <p className="text-sm text-muted mb-4">
          {filtered.length} invitation{filtered.length !== 1 ? "s" : ""}
          {filtered.length !== invitations.length &&
            ` (${invitations.length} total)`}
        </p>
      )}

      {/* List */}
      <Card padding={false}>
        {loading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted/10 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {search || statusFilter !== "all" || occasionFilter !== "all"
                ? "No invitations match your filters"
                : "No invitations yet"}
            </h2>
            <p className="text-sm text-muted mb-4 max-w-sm">
              {search || statusFilter !== "all" || occasionFilter !== "all"
                ? "Try adjusting your search or filters."
                : "Create your first invitation to get started."}
            </p>
            {!search && statusFilter === "all" && occasionFilter === "all" && (
              <Link href="/admin/invitations/new">
                <Button>Create Invitation</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((inv) => (
              <div
                key={inv._id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:bg-surface/50 transition-colors"
              >
                <Link
                  href={`/admin/invitations/${inv._id}/edit`}
                  className="flex-1 min-w-0"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-foreground truncate">
                      {inv.groomName}
                    </p>
                    <span className="text-muted">&</span>
                    <p className="font-medium text-foreground truncate">
                      {inv.brideName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted flex-wrap">
                    <span className="truncate">/invite/{inv.slug}</span>
                    <span className="text-border">|</span>
                    <span>
                      {inv.eventDate
                        ? formatDate(inv.eventDate)
                        : "No date set"}
                    </span>
                    {inv.views !== undefined && (
                      <>
                        <span className="text-border">|</span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          {inv.views}
                        </span>
                      </>
                    )}
                  </div>
                </Link>

                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  <Badge
                    variant={
                      inv.status === "published" ? "success" : "warning"
                    }
                  >
                    {inv.status}
                  </Badge>
                  <Badge variant={occasionBadgeVariant(inv.occasionType)}>
                    {inv.occasionType}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePublishToggle(inv._id, inv.status)}
                  >
                    {inv.status === "published" ? "Unpublish" : "Publish"}
                  </Button>
                  <Link href={`/admin/invitations/${inv._id}/rsvp`}>
                    <Button variant="ghost" size="sm">
                      RSVPs
                    </Button>
                  </Link>
                  {inv.status === "published" && (
                    <Link href={`/invite/${inv.slug}`} target="_blank">
                      <Button variant="ghost" size="sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyLink(inv.slug)}
                  >
                    {copiedSlug === inv.slug ? (
                      <span className="text-green-600 text-xs">Copied!</span>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(inv._id)}
                  >
                    <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Invitation"
        message="Are you sure you want to delete this invitation? This action cannot be undone."
        confirmLabel="Delete"
        loading={deleting}
        variant="danger"
      />
    </div>
  );
}
