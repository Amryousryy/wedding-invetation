"use client";

import Link from "next/link";
import { motion } from "framer-motion";

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-3xl sm:text-4xl font-['var(--font-arabic)'] text-center text-foreground mb-2">
      {children}
    </h2>
  );
}

function SectionSubheading({ children }: { children: string }) {
  return (
    <p className="text-muted text-center max-w-lg mx-auto mb-12 sm:mb-16 leading-relaxed">
      {children}
    </p>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const benefits = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    title: "Digital Invitation Link",
    description: "No printing needed. Share a beautiful private link with all your guests via WhatsApp, email, or social media.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Live RSVP Tracking",
    description: "Guests confirm attendance online. You see real-time numbers: who's coming, who's not, and total guest count.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Photo Gallery",
    description: "Showcase your engagement photos or wedding album in a beautiful lightbox gallery that guests can browse.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Venue & Google Maps",
    description: "Display your venue with address and a direct Google Maps link. Guests never get lost on the big day.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
      </svg>
    ),
    title: "WhatsApp Sharing",
    description: "Share the invitation directly on WhatsApp with one tap. Guests can also contact you through the invitation page.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: "Music & Themes",
    description: "Choose from elegant themes with customizable colors and fonts. Add background music that plays on tap.",
  },
];

const steps = [
  {
    number: "01",
    title: "Send Your Details",
    description: "Tell us the couple names, date, venue, and any message you'd like to share. Send us your favorite photos.",
  },
  {
    number: "02",
    title: "We Design Your Invitation",
    description: "We create your personalized digital invitation with your chosen theme, photos, and all event details.",
  },
  {
    number: "03",
    title: "Receive Your Private Link",
    description: "You get a unique link like your-venue.com/invite/your-names. Preview and request any changes.",
  },
  {
    number: "04",
    title: "Share with Guests",
    description: "Send the link via WhatsApp, email, or social media. Guests RSVP, view gallery, and save the date — all in one place.",
  },
];

const packages = [
  {
    name: "Basic",
    price: "500",
    currency: "EGP",
    popular: false,
    features: [
      "One-page digital invitation",
      "Couple names & occasion",
      "Event date, time & venue",
      "Google Maps link",
      "WhatsApp share button",
      "Mobile-friendly design",
      "Delivery in 24 hours",
    ],
  },
  {
    name: "Premium",
    price: "1,200",
    currency: "EGP",
    popular: true,
    features: [
      "Everything in Basic",
      "Up to 10 photo gallery",
      "Live RSVP form & tracking",
      "Countdown timer",
      "Theme & color customization",
      "Font selection",
      "Delivery in 48 hours",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Luxury",
    price: "2,500",
    currency: "EGP",
    popular: false,
    features: [
      "Everything in Premium",
      "Unlimited gallery photos",
      "Background music",
      "Custom visual direction",
      "Multiple invitation designs",
      "Advanced animations",
      "Unlimited revisions",
      "Priority support",
      "Delivery in 72 hours",
    ],
  },
];

const faqs = [
  {
    question: "How long does it take to create an invitation?",
    answer: "Basic invitations are delivered within 24 hours. Premium within 48 hours, and Luxury within 72 hours. Rush delivery is available upon request.",
  },
  {
    question: "Can I edit the details after it's published?",
    answer: "Yes. All packages include the ability to update details like date, time, venue, and message. Photos can be added or changed anytime.",
  },
  {
    question: "Can I add my own photos?",
    answer: "Absolutely. You can upload engagement photos, pre-wedding shots, or any images you'd like to share with your guests. Basic package includes cover photo, Premium up to 10 photos, Luxury unlimited.",
  },
  {
    question: "Does it work on mobile phones?",
    answer: "Yes — every invitation is designed mobile-first and looks beautiful on any device: iPhone, Android, tablet, or desktop.",
  },
  {
    question: "Can guests confirm attendance?",
    answer: "Yes! Premium and Luxury packages include a live RSVP form. Guests submit their name, phone number, and whether they're attending. You can see all responses in your dashboard.",
  },
  {
    question: "What if I need changes after delivery?",
    answer: "Minor changes are always free. Major revisions depend on your package: Premium includes 2 rounds, Luxury includes unlimited revisions.",
  },
  {
    question: "Do you support Arabic content?",
    answer: "Yes. All invitations fully support Arabic and English content, including Arabic-optimized fonts and right-to-left text flow.",
  },
  {
    question: "How do I share the invitation with guests?",
    answer: "You receive a unique private link. Share it on WhatsApp, Facebook, Instagram, or email. Guests open it in their browser — no app needed.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-['var(--font-arabic)'] text-foreground font-semibold tracking-tight">
            Wedding Invitation Builder
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/invite/ahmed-and-fatima"
              className="text-sm text-muted hover:text-foreground transition-colors hidden sm:block"
            >
              Demo
            </Link>
            <Link
              href="/admin/login"
              className="text-sm px-4 py-2 rounded-xl border border-border text-foreground hover:bg-surface transition-colors"
            >
              Login
            </Link>
            <Link
              href="/admin/invitations/new"
              className="text-sm px-4 py-2 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 pt-24 sm:pt-32 pb-20 sm:pb-28 text-center relative z-10">
          <FadeIn>
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-medium mb-6">
              Wedding & Engagement Invitations
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-['var(--font-arabic)'] text-foreground leading-tight mb-6">
              Beautiful Digital
              <br />
              Wedding Invitations
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Create a stunning, interactive invitation page for your wedding or
              engagement. Share it instantly via WhatsApp. Guests RSVP, view
              photos, and save the date — all online.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/admin/invitations/new"
                className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white rounded-xl font-medium text-base hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              >
                Create Your Invitation
              </Link>
              <Link
                href="/invite/ahmed-and-fatima"
                className="w-full sm:w-auto px-8 py-3.5 border border-border rounded-xl font-medium text-base text-foreground hover:bg-surface transition-colors"
              >
                View Live Demo
              </Link>
              {typeof process !== "undefined" && process.env.NEXT_PUBLIC_SALES_WHATSAPP && (
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_SALES_WHATSAPP}?text=${encodeURIComponent("Hi! I want to create a digital wedding invitation.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#25D366] text-[#25D366] rounded-xl font-medium text-base hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                  </svg>
                  Start on WhatsApp
                </a>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
        <FadeIn>
          <SectionHeading>Everything You Need</SectionHeading>
          <SectionSubheading>
            One beautiful page with all the features your guests need — and all
            the tools you need to manage your event.
          </SectionSubheading>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {benefits.map((benefit, i) => (
            <FadeIn key={benefit.title} delay={0.05 * i}>
              <div className="p-6 sm:p-7 bg-white rounded-2xl border border-border/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  {benefit.icon}
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary/5 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <SectionHeading>How It Works</SectionHeading>
            <SectionSubheading>
              From your details to a live invitation in 24 hours.
            </SectionSubheading>
          </FadeIn>
          <div className="space-y-8 sm:space-y-12">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={0.1 * i}>
                <div className="flex items-start gap-6 sm:gap-10">
                  <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-primary/10 items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-primary">
                      {step.number}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="sm:hidden text-xs uppercase tracking-wider text-primary font-semibold mb-1">
                      Step {step.number}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
        <FadeIn>
          <SectionHeading>Simple Pricing</SectionHeading>
          <SectionSubheading>
            Choose the package that fits your event. All prices in Egyptian
            Pounds.
          </SectionSubheading>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <FadeIn key={pkg.name} delay={0.1 * i}>
              <div
                className={`relative p-7 sm:p-8 rounded-2xl border-2 transition-all duration-300 ${
                  pkg.popular
                    ? "border-primary bg-white shadow-xl shadow-primary/10 scale-105 md:scale-105"
                    : "border-border/60 bg-white hover:border-primary/30"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-medium rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {pkg.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-foreground">
                    {pkg.price}
                  </span>
                  <span className="text-sm text-muted">{pkg.currency}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <svg
                        className="w-4 h-4 text-primary mt-0.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-muted">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/admin/invitations/new"
                  className={`block w-full py-3 rounded-xl text-center text-sm font-medium transition-all ${
                    pkg.popular
                      ? "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                      : "border border-border text-foreground hover:bg-surface"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.4}>
          <p className="text-center text-xs text-muted mt-6">
            Prices are for the digital invitation service. Custom requests and
            rush delivery available upon request.
          </p>
        </FadeIn>
        {typeof process !== "undefined" && process.env.NEXT_PUBLIC_SALES_WHATSAPP && (
          <FadeIn delay={0.5}>
            <div className="text-center mt-8">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_SALES_WHATSAPP}?text=${encodeURIComponent("Hi! I'm interested in your wedding invitation packages. Can you tell me more?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#25D366] text-[#25D366] rounded-xl font-medium text-sm hover:bg-[#25D366] hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                </svg>
                Talk to Us on WhatsApp
              </a>
            </div>
          </FadeIn>
        )}
      </section>

      {/* FAQ */}
      <section className="bg-primary/5 py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <SectionHeading>Frequently Asked Questions</SectionHeading>
            <SectionSubheading>
              Everything you need to know about our service.
            </SectionSubheading>
          </FadeIn>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={faq.question} delay={0.03 * i}>
                <details className="group bg-white rounded-2xl border border-border/50 overflow-hidden">
                  <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                    <span className="text-sm sm:text-base font-medium text-foreground pr-4">
                      {faq.question}
                    </span>
                    <svg
                      className="w-4 h-4 text-muted shrink-0 group-open:rotate-180 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <p className="text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-border/50 py-6">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-muted">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              No app download required
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Mobile-first design
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Private shareable link
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              RSVP tracking included
            </span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 sm:py-28 text-center">
        <FadeIn>
          <span className="text-4xl block mb-6 opacity-30">✦</span>
          <h2 className="text-3xl sm:text-4xl font-['var(--font-arabic)'] text-foreground mb-4 leading-tight">
            Ready to Create Your Invitation?
          </h2>
          <p className="text-muted max-w-lg mx-auto mb-8 leading-relaxed">
            Your private invitation link will be ready in 24 hours. Share it
            with your guests and start tracking RSVPs instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/admin/invitations/new"
              className="inline-flex items-center px-8 py-3.5 bg-primary text-white rounded-xl font-medium text-base hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              Create Your Invitation Now
            </Link>
            {typeof process !== "undefined" && process.env.NEXT_PUBLIC_SALES_WHATSAPP && (
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_SALES_WHATSAPP}?text=${encodeURIComponent("Hi! I want to create a digital wedding invitation.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#25D366] text-[#25D366] rounded-xl font-medium text-base hover:bg-[#25D366] hover:text-white transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                </svg>
                Start on WhatsApp
              </a>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
            <p className="text-sm text-muted">
              Wedding Invitation Builder &nbsp;✦&nbsp; {new Date().getFullYear()}
            </p>
            <div className="flex items-center gap-4 sm:gap-6 text-sm text-muted flex-wrap justify-center">
              <Link href="/invite/ahmed-and-fatima" className="hover:text-foreground transition-colors">
                Live Demo
              </Link>
              <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/admin/login" className="hover:text-foreground transition-colors">
                Admin Login
              </Link>
            </div>
          </div>
          <p className="text-xs text-muted/60 text-center">
            Digital wedding and engagement invitation service. Mobile-first design with RSVP tracking,
            photo gallery, Google Maps, and WhatsApp sharing.
          </p>
        </div>
      </footer>
    </div>
  );
}
