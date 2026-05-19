"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Upload } from "@/components/ui/Upload";
import { slugify, generateSlug } from "@/lib/utils";
import { useUpload } from "@/lib/upload";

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

const defaultForm = {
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
};

export default function NewInvitation() {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const upload = useUpload();

  useEffect(() => {
    if (!slugManuallyEdited && form.groomName && form.brideName) {
      setForm((prev) => ({
        ...prev,
        slug: generateSlug(form.groomName, form.brideName),
      }));
    }
  }, [form.groomName, form.brideName, slugManuallyEdited]);

  const handleChange = useCallback((field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSlugChange = (value: string) => {
    setSlugManuallyEdited(true);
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
        galleryImages: [
          ...prev.galleryImages,
          ...results.map((r) => r.url),
        ],
      }));
    }
  };

  const removeGalleryImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (status: "draft" | "published") => {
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

    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: form.slug,
          status,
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
        router.push("/admin/invitations");
      } else {
        setError(json.message || "Failed to create invitation");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="New Invitation"
        description="Create a new wedding invitation"
      />

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {error}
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
              placeholder="Enter groom name"
              value={form.groomName}
              onChange={(e) => handleChange("groomName", e.target.value)}
              required
            />
            <Input
              label="Bride Name"
              placeholder="Enter bride name"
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
              placeholder="e.g. Together with our families"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              hint="Optional subtitle for the invitation"
            />
          </div>
          <div className="mt-4">
            <Textarea
              label="Invitation Message"
              placeholder="Write your invitation message..."
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Public URL
          </h3>
          <Input
            label="Slug"
            placeholder="auto-generated-slug"
            value={form.slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            hint="Your invitation will be available at: /invite/{slug}"
          />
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
              placeholder="Enter venue name"
              value={form.venueName}
              onChange={(e) => handleChange("venueName", e.target.value)}
            />
            <Input
              label="Venue Address"
              placeholder="Enter venue address"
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
              hint="Direct link to an audio file (MP3, AAC) for background music on the invitation page. Must be a publicly accessible URL"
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
            Cancel
          </Button>
          <Button
            loading={loading || upload.uploading}
            onClick={() => handleSubmit("draft")}
          >
            Save as Draft
          </Button>
          <Button
            loading={loading || upload.uploading}
            variant="secondary"
            onClick={() => handleSubmit("published")}
          >
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}
