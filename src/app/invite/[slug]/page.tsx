import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cache } from "react";
import { connectDB } from "@/lib/db";
import Invitation from "@/models/Invitation";
import { ThemeStyle } from "@/components/invitation/ThemeStyle";
import { Countdown } from "@/components/invitation/Countdown";
import { RSVPForm } from "@/components/invitation/RSVPForm";
import { MusicToggle } from "@/components/invitation/MusicToggle";
import { GalleryLightbox } from "@/components/invitation/GalleryLightbox";
import { SectionReveal } from "@/components/invitation/SectionReveal";
import { CopyLinkButton } from "@/components/invitation/CopyLinkButton";
import { ViewCounter } from "@/components/invitation/ViewCounter";
import { getGoogleCalendarUrl } from "@/lib/calendar";
import { getPublicUrl, getWhatsappShareUrl } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

const ORNAMENTS: Record<string, string> = {
  "luxury-arabic": "✦",
  "modern-minimal": "◆",
  "floral-romantic": "✿",
};

const getInvitation = cache(async (slug: string) => {
  await connectDB();
  const invitation = await Invitation.findOne({ slug, status: "published" }).lean();
  return invitation ? JSON.parse(JSON.stringify(invitation)) : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const inv = await getInvitation(slug);

  if (!inv) {
    return { title: "Invitation Not Found" };
  }

  return {
    title: `${inv.groomName} & ${inv.brideName} - Wedding Invitation`,
    description: inv.message || "Join us in celebrating our special day.",
    openGraph: {
      title: `${inv.groomName} & ${inv.brideName}`,
      description: inv.message || "Wedding Invitation",
      images: inv.coverImage ? [{ url: inv.coverImage }] : [],
    },
  };
}

function SectionDivider({ template }: { template?: string }) {
  const ornament = ORNAMENTS[template || "luxury-arabic"] || "✦";
  return (
    <div className="flex items-center justify-center gap-3 py-8 sm:py-10">
      <span className="w-8 h-px bg-border"></span>
      <span className="text-2xl ornament">{ornament}</span>
      <span className="w-8 h-px bg-border"></span>
    </div>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <p className="text-sm uppercase tracking-[0.2em] text-muted mb-8 text-center font-medium">
      {children}
    </p>
  );
}

function formatEventDate(dateStr: string, timeStr?: string): string {
  const d = new Date(dateStr);
  const date = d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  if (!timeStr) return date;
  return `${date} at ${timeStr}`;
}

export default async function InvitePage({ params }: Props) {
  const { slug } = await params;
  const inv = await getInvitation(slug);

  if (!inv) {
    notFound();
  }

  const template = inv.theme?.template || "luxury-arabic";
  const ornament = ORNAMENTS[template] || "✦";
  const publicUrl = getPublicUrl(slug);
  const shareText = `You're invited to ${inv.groomName} & ${inv.brideName}'s ${inv.occasionType}! ${inv.eventDate ? formatEventDate(inv.eventDate, inv.eventTime) : ""}`;
  const whatsappShareUrl = getWhatsappShareUrl(publicUrl, shareText);
  const whatsappContactUrl = inv.whatsappNumber
    ? `https://wa.me/${inv.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hi! I received your wedding invitation and I'm so excited to celebrate with you!`)}`
    : null;

  const calendarUrl = getGoogleCalendarUrl({
    title: `${inv.groomName} & ${inv.brideName} - ${inv.occasionType}`,
    date: inv.eventDate || "",
    time: inv.eventTime || "",
    venue: inv.venueName || "",
    address: inv.venueAddress || "",
    details: `${publicUrl}\n\n${inv.message || ""}`,
  });

  const occasionLabel =
    inv.occasionType === "wedding"
      ? "Wedding Invitation"
      : inv.occasionType === "engagement"
        ? "Engagement Invitation"
        : "Katb Ketab Invitation";

  return (
    <>
      <ThemeStyle
        primaryColor={inv.theme?.primaryColor || "#c9a96e"}
        secondaryColor={inv.theme?.secondaryColor || "#8b7355"}
        fontFamily={inv.theme?.fontFamily || "serif"}
        template={template}
      />

      <ViewCounter invitationId={inv._id} />

      {inv.musicUrl && inv.settings?.showMusic && (
        <MusicToggle musicUrl={inv.musicUrl} />
      )}

      <div className="invitation-page min-h-screen">
        {/* Hero */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          {inv.coverImage ? (
            <div className="absolute inset-0">
              <Image
                src={inv.coverImage}
                alt={`${inv.groomName} & ${inv.brideName} wedding cover`}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
            </div>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
          )}

          <div className={`relative z-10 max-w-lg ${inv.coverImage ? "text-white" : "text-foreground"}`}>
            <SectionReveal>
              <p className={`text-sm uppercase tracking-[0.3em] mb-6 ${inv.coverImage ? "text-white/80" : "text-muted"}`}>
                {occasionLabel}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl font-['var(--invitation-font)'] leading-tight mb-2 break-words ${inv.coverImage ? "text-white" : "text-foreground"}`}>
                {inv.groomName}
              </h1>
            </SectionReveal>

            <SectionReveal delay={0.4}>
              <div className="flex items-center justify-center gap-4 my-4">
                <span className="w-12 h-px bg-current opacity-30"></span>
                <span className="text-3xl ornament" style={{ opacity: 0.5 }}>&</span>
                <span className="w-12 h-px bg-current opacity-30"></span>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.6}>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl font-['var(--invitation-font)'] leading-tight mb-6 break-words ${inv.coverImage ? "text-white" : "text-foreground"}`}>
                {inv.brideName}
              </h1>
            </SectionReveal>

            {inv.eventDate && (
              <SectionReveal delay={0.8}>
                <p className={`text-lg font-light tracking-wide ${inv.coverImage ? "text-white/80" : "text-muted"}`}>
                  {formatEventDate(inv.eventDate, inv.eventTime || undefined)}
                </p>
              </SectionReveal>
            )}

            <SectionReveal delay={1.0}>
              <div className="mt-12 animate-bounce">
                <svg className={`w-6 h-6 mx-auto ${inv.coverImage ? "text-white/60" : "text-muted"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Invitation Message */}
        {inv.title || inv.message ? (
          <section className="px-6 py-20 sm:py-24 max-w-2xl mx-auto text-center">
            <SectionReveal>
              <span className="text-4xl ornament block mb-6">{ornament}</span>
            </SectionReveal>

            {inv.title && (
              <SectionReveal delay={0.2}>
                <h2 className="text-2xl sm:text-3xl font-['var(--invitation-font)'] mb-6 text-foreground leading-snug">
                  {inv.title}
                </h2>
              </SectionReveal>
            )}

            {inv.message && (
              <SectionReveal delay={0.3}>
                <p className="text-muted leading-relaxed text-base sm:text-lg max-w-md mx-auto">
                  {inv.message}
                </p>
              </SectionReveal>
            )}
          </section>
        ) : null}

        {inv.title || inv.message ? <SectionDivider template={template} /> : null}

        {/* Countdown */}
        {inv.settings?.showCountdown && inv.eventDate && (
          <>
            <section className="px-6 py-16 sm:py-20 max-w-2xl mx-auto text-center">
              <SectionReveal>
                <SectionHeading>Counting down to the big day</SectionHeading>
              </SectionReveal>
              <SectionReveal delay={0.2}>
                <Countdown targetDate={inv.eventDate} />
              </SectionReveal>
            </section>
            <SectionDivider template={template} />
          </>
        )}

        {/* Event Details */}
        <section className="px-6 py-16 sm:py-20 max-w-2xl mx-auto text-center">
          <SectionReveal>
            <SectionHeading>Event Details</SectionHeading>
          </SectionReveal>

          <div className="space-y-6 max-w-sm mx-auto">
            {inv.eventDate && (
              <SectionReveal delay={0.1}>
                <div className="p-5 sm:p-6 bg-white/60 backdrop-blur-sm border border-border/50 rounded-2xl text-left">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-inv/10 flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--invitation-primary)20" }}>
                      <svg className="w-5 h-5" style={{ color: "var(--invitation-primary)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-base font-medium text-foreground">
                        {new Date(inv.eventDate).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      {inv.eventTime && (
                        <p className="text-muted text-sm mt-0.5">{inv.eventTime}</p>
                      )}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            )}

            {inv.venueName && (
              <SectionReveal delay={0.2}>
                <div className="p-5 sm:p-6 bg-white/60 backdrop-blur-sm border border-border/50 rounded-2xl text-left">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-inv/10 flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--invitation-primary)20" }}>
                      <svg className="w-5 h-5" style={{ color: "var(--invitation-primary)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-base font-medium text-foreground">
                        {inv.venueName}
                      </p>
                      {inv.venueAddress && (
                        <p className="text-muted text-sm mt-0.5">{inv.venueAddress}</p>
                      )}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {inv.settings?.showMap && inv.mapUrl && (
              <SectionReveal delay={0.3}>
                <a
                  href={inv.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-inv text-white rounded-xl text-sm font-medium hover:opacity-90 transition-all"
                  style={{ backgroundColor: "var(--invitation-primary)" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  View on Google Maps
                </a>
              </SectionReveal>
            )}

            {inv.eventDate && (
              <SectionReveal delay={0.4}>
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-white/60 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
                  </svg>
                  Add to Calendar
                </a>
              </SectionReveal>
            )}
          </div>
        </section>

        <SectionDivider template={template} />

        {/* Gallery */}
        {inv.settings?.showGallery && inv.galleryImages?.length > 0 && (
          <>
            <section className="px-6 py-16 sm:py-20 max-w-2xl mx-auto">
              <SectionReveal>
                <SectionHeading>Gallery</SectionHeading>
              </SectionReveal>
              <GalleryLightbox images={inv.galleryImages} />
            </section>
            <SectionDivider template={template} />
          </>
        )}

        {/* RSVP */}
        {inv.settings?.showRSVP && (
          <section id="rsvp" className="px-6 py-16 sm:py-20 max-w-lg mx-auto">
            <SectionReveal>
              <SectionHeading>RSVP</SectionHeading>
              <h2 className="text-2xl font-['var(--invitation-font)'] text-foreground text-center mb-8 leading-snug">
                Will you be joining us?
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className="bg-white/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 sm:p-8">
                <RSVPForm invitationId={inv._id} />
              </div>
            </SectionReveal>
          </section>
        )}

        {/* Footer */}
        <footer className="px-6 py-16 sm:py-20 text-center border-t border-border/50">
          <SectionReveal>
            <span className="text-3xl ornament block mb-6">{ornament}</span>
            <p className="text-xl sm:text-2xl font-['var(--invitation-font)'] text-foreground mb-1">
              {inv.groomName}
            </p>
            <p className="text-muted text-sm">&</p>
            <p className="text-xl sm:text-2xl font-['var(--invitation-font)'] text-foreground mb-6">
              {inv.brideName}
            </p>
          </SectionReveal>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-xl text-sm font-medium hover:bg-[#20BD5C] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Share on WhatsApp
            </a>

            <CopyLinkButton url={publicUrl} />

            {whatsappContactUrl && (
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-white/60 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Contact Us
              </a>
            )}
          </div>

          <SectionReveal delay={0.3}>
            <p className="text-xs text-muted/60 mt-10">
              Made with love &nbsp;{ornament}&nbsp; {new Date().getFullYear()}
            </p>
          </SectionReveal>
        </footer>
      </div>
    </>
  );
}
