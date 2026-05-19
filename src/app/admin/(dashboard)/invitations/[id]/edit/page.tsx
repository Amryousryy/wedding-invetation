"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Upload } from "@/components/ui/Upload";
import { slugify, getPublicUrl } from "@/lib/utils";
import { useUpload } from "@/lib/upload";
import type { Invitation } from "@/types/invitation";

const occasionOptions = [
  { value: "wedding", label: "Wedding" },
  { value: "engagement", label: "Engagement" },
  { value: "katb-ketab", label: "Katb Ketab" },
];

const templateOptions = [
  { value: "luxury-arabic", label: "Luxury Arabic" },
  { value: "modern-minimal", label: "Modern Minimal" },
  { value: "floral-romantic", label: "Floral Romantic" },
];

const fontOptions = [
  { value: "serif", label: "Serif (Romantic)" },
  { value: "sans-serif", label: "Sans Serif (Modern)" },
  { value: "Noto Naskh Arabic", label: "Arabic Elegant" },
];

export default function EditInvitation() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);
  const upload = useUpload();

  const [form, setForm] = useState({
    groomName: "",
    brideName: "",
    occasionType: "wedding",
    title: "",
    message: "",
    eventDate: "",
    eventTime: "",
    venueName: "",
    venueAddress: "",
    mapUrl: "",
    slug: "",
    whatsappNumber: "",
    coverImage: "",
    galleryImages: [] as string[],
    musicUrl: "",
    template: "luxury-arabic",
    primaryColor: "#c9a96e",
    secondaryColor: "#8b7355",
    fontFamily: "serif",
    showCountdown: true,
    showGallery: true,
    showRSVP: true,
    showMusic: false,
    showMap: true,
  });

  const [status, setStatus] = useState<string>("draft");

  useEffect(() => {
    async function fetchInvitation() {
      try {
        const res = await fetch(`/api/invitations/${id}`);
        const json = await res.json();
        if (json.success) {
          const inv = json.data;
          setStatus(inv.status || "draft");
          setForm({
            groomName: inv.groomName || "",
            brideName: inv.brideName || "",
            occasionType: inv.occasionType || "wedding",
            title: inv.title || "",
            message: inv.message || "",
            eventDate: inv.eventDate ? inv.eventDate.split("T")[0] : "",
            eventTime: inv.eventTime || "",
            venueName: inv.venueName || "",
            venueAddress: inv.venueAddress || "",
            mapUrl: inv.mapUrl || "",
            slug: inv.slug || "",
            whatsappNumber: inv.whatsappNumber || "",
            coverImage: inv.coverImage || "",
            galleryImages: inv.galleryImages || [],
            musicUrl: inv.musicUrl || "",
            template: inv.theme?.template || "luxury-arabic",
            primaryColor: inv.theme?.primaryColor || "#c9a96e",
            secondaryColor: inv.theme?.secondaryColor || "#8b7355",
            fontFamily: inv.theme?.fontFamily || "serif",
            showCountdown: inv.settings?.showCountdown ?? true,
            showGallery: inv.settings?.showGallery ?? true,
            showRSVP: inv.settings?.showRSVP ?? true,
            showMusic: inv.settings?.showMusic ?? false,
            showMap: inv.settings?.showMap ?? true,
          });
        } else {
          setError("Invitation not found");
        }
      } catch {
        setError("Failed to load invitation");
      } finally {
        setFetching(false);
      }
    }
    fetchInvitation();
  }, [id]);

  const handleChange = useCallback((field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSlugChange = (value: string) => {
    setForm((prev) => ({ ...prev, slug: slugify(value) }));
  };

  const handleCoverUpload = async (files: File[]) => {
    if (files.length === 0) return;
    const result = await upload.uploadFile(files[0]);
    if (result) {
      setForm((prev) => ({ ...prev, coverImage: result.url }));
    }
  };

  const handleGalleryUpload = async (files: File[]) => {
    const results = await upload.uploadMultiple(files);
    if (results.length > 0) {
      setForm((prev) => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...results.map((r) => r.url)],
      }));
    }
  };

  const removeGalleryImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getPublicUrl(form.slug));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async () => {
    if (!form.groomName || !form.brideName) {
      setError("Groom name and bride name are required");
      return;
    }

    if (!form.slug) {
      setError("Slug is required");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`/api/invitations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: form.slug,
          occasionType: form.occasionType,
          groomName: form.groomName,
          brideName: form.brideName,
          title: form.title,
          message: form.message,
          eventDate: form.eventDate || undefined,
          eventTime: form.eventTime,
          venueName: form.venueName,
          venueAddress: form.venueAddress,
          mapUrl: form.mapUrl,
          coverImage: form.coverImage,
          galleryImages: form.galleryImages,
          musicUrl: form.musicUrl,
          whatsappNumber: form.whatsappNumber,
          theme: {
            template: form.template,
            primaryColor: form.primaryColor,
            secondaryColor: form.secondaryColor,
            fontFamily: form.fontFamily,
          },
          settings: {
            showCountdown: form.showCountdown,
            showGallery: form.showGallery,
            showRSVP: form.showRSVP,
            showMusic: form.showMusic,
            showMap: form.showMap,
          },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSuccess("Changes saved successfully");
      } else {
        setError(json.message || "Failed to update invitation");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted/20 rounded animate-pulse" />
        <div className="h-64 bg-muted/10 rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Edit Invitation"
        description="Update your invitation details"
        action={
          status === "published" ? (
            <Link
              href={`/invite/${form.slug}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Public Page
            </Link>
          ) : undefined
        }
      />

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">
          {success}
        </div>
      )}

      {upload.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {upload.error}
        </div>
      )}

      <div className="space-y-6 max-w-3xl">
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Couple Info
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Groom Name"
              value={form.groomName}
              onChange={(e) => handleChange("groomName", e.target.value)}
              required
            />
            <Input
              label="Bride Name"
              value={form.brideName}
              onChange={(e) => handleChange("brideName", e.target.value)}
              required
            />
            <Select
              label="Occasion Type"
              options={occasionOptions}
              value={form.occasionType}
              onChange={(e) => handleChange("occasionType", e.target.value)}
            />
            <Input
              label="Title"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
          </div>
          <div className="mt-4">
            <Textarea
              label="Invitation Message"
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Public URL
          </h3>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <Input
                label="Slug"
                value={form.slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                hint={`Public link: /invite/${form.slug}`}
              />
            </div>
            <Button variant="outline" onClick={handleCopyLink}>
              {copied ? "Copied!" : "Copy Link"}
            </Button>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Event Info
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Event Date"
              type="date"
              value={form.eventDate}
              onChange={(e) => handleChange("eventDate", e.target.value)}
            />
            <Input
              label="Event Time"
              type="time"
              value={form.eventTime}
              onChange={(e) => handleChange("eventTime", e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Location
          </h3>
          <div className="space-y-4">
            <Input
              label="Venue Name"
              value={form.venueName}
              onChange={(e) => handleChange("venueName", e.target.value)}
            />
            <Input
              label="Venue Address"
              value={form.venueAddress}
              onChange={(e) => handleChange("venueAddress", e.target.value)}
            />
            <Input
              label="Google Maps URL"
              placeholder="Paste Google Maps link"
              value={form.mapUrl}
              onChange={(e) => handleChange("mapUrl", e.target.value)}
              hint="Paste a Google Maps directions URL so guests can navigate to the venue"
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Contact
          </h3>
            <Input
              label="WhatsApp Number"
              placeholder="e.g. +201234567890"
              value={form.whatsappNumber}
              onChange={(e) => handleChange("whatsappNumber", e.target.value)}
              hint="Guests can contact you directly via WhatsApp. Include country code, e.g. +201234567890"
            />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Media
          </h3>
          <div className="space-y-6">
            <Upload
              label="Cover Image"
              accept="image/*"
              preview={form.coverImage || undefined}
              onUpload={handleCoverUpload}
            />
            {upload.uploading && (
              <p className="text-xs text-muted">Uploading images...</p>
            )}
            <Upload
              label="Gallery Images"
              accept="image/*"
              multiple
              preview={form.galleryImages}
              onUpload={handleGalleryUpload}
            />
            {form.galleryImages.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {form.galleryImages.map((url, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={url}
                      alt={`Gallery ${i + 1}`}
                      className="w-20 h-20 object-cover rounded-lg border border-border"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(i)}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Input
              label="Background Music URL (optional)"
              placeholder="Paste audio file URL"
              value={form.musicUrl}
              onChange={(e) => handleChange("musicUrl", e.target.value)}
              hint="Direct link to an audio file (MP3, AAC) for background music. Must be a publicly accessible URL"
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Theme
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {templateOptions.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => handleChange("template", t.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    form.template === t.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <div
                    className={`w-full h-12 rounded-lg mb-2 ${
                      t.value === "luxury-arabic"
                        ? "bg-gradient-to-r from-ivory to-gold/30"
                        : t.value === "modern-minimal"
                          ? "bg-gradient-to-r from-white to-gray-200"
                          : "bg-gradient-to-r from-pink-50 to-rose/30"
                    }`}
                  />
                  <p className="text-sm font-medium text-foreground">
                    {t.label}
                  </p>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Primary Color"
                type="color"
                value={form.primaryColor}
                onChange={(e) => handleChange("primaryColor", e.target.value)}
              />
              <Input
                label="Secondary Color"
                type="color"
                value={form.secondaryColor}
                onChange={(e) => handleChange("secondaryColor", e.target.value)}
              />
            </div>
            <Select
              label="Font Style"
              options={fontOptions}
              value={form.fontFamily}
              onChange={(e) => handleChange("fontFamily", e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Settings
          </h3>
          <div className="space-y-3">
            {([
              ["showCountdown", "Show Countdown Timer"],
              ["showGallery", "Show Image Gallery"],
              ["showRSVP", "Show RSVP Form"],
              ["showMusic", "Show Music Player"],
              ["showMap", "Show Map Button"],
            ] as const).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface/50 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={form[key] as boolean}
                  onChange={(e) => handleChange(key, e.target.checked)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50"
                />
                <span className="text-sm text-foreground">{label}</span>
              </label>
            ))}
          </div>
        </Card>

        <div className="flex items-center gap-3 justify-end pb-8">
          <Button
            variant="outline"
            onClick={() => router.push("/admin/invitations")}
          >
            Back to List
          </Button>
          <Button
            loading={loading || upload.uploading}
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
