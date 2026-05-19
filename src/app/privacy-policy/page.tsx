import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <Link
          href="/"
          className="text-sm text-primary hover:text-primary/80 transition-colors mb-8 inline-block"
        >
          &larr; Back to Home
        </Link>

        <h1 className="text-3xl sm:text-4xl font-['var(--font-arabic)'] text-foreground mb-8">
          Privacy Policy
        </h1>

        <p className="text-sm text-muted mb-8">
          Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>

        <div className="prose prose-sm max-w-none text-muted space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              1. What Data We Collect
            </h2>
            <p>
              When a guest submits an RSVP through an invitation page, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Guest name (required for RSVP)</li>
              <li>Phone number (optional, provided by the guest)</li>
              <li>Attendance status (attending, not attending, or maybe)</li>
              <li>Number of guests</li>
              <li>Optional message to the couple</li>
            </ul>
            <p className="mt-3">
              When an invitation is created through the admin dashboard, we store the
              invitation details provided by the admin, including couple names, event
              details, venue information, uploaded images, and theme preferences.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              2. Why We Collect This Data
            </h2>
            <p>
              The data is collected solely to provide the digital invitation service:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>To display invitation details to guests</li>
              <li>To allow guests to confirm their attendance</li>
              <li>To help the couple track RSVPs and manage their guest list</li>
              <li>To enable communication between the couple and their guests</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              3. Who Can See the Data
            </h2>
            <p>
              Guest RSVP data is accessible to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>The service administrator who manages the invitation</li>
              <li>The couple (if the admin shares the data with them)</li>
            </ul>
            <p className="mt-3">
              Invitation content (couple names, photos, event details) is visible to
              anyone who has the private invitation link. The link is semi-private —
              only those who receive it from the couple can access the invitation page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              4. Data Storage & Security
            </h2>
            <p>
              All data is stored securely in a MongoDB database with encrypted
              connections. We implement reasonable security measures to protect your
              data. However, no online service is 100% secure, and we cannot
              guarantee absolute security.
            </p>
            <p className="mt-2">
              Images uploaded to Cloudinary are stored securely and are only
              accessible through the invitation page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              5. Data Retention
            </h2>
            <p>
              We retain your data for as long as your invitation account is active
              or as needed to provide the service. If you request deletion of your
              invitation, all associated data (including RSVPs and images) will be
              removed from our systems.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              6. Third-Party Services
            </h2>
            <p>
              We use the following third-party services:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>MongoDB Atlas</strong> — Database hosting (data stored in secure cloud servers)</li>
              <li><strong>Cloudinary</strong> — Image and media hosting and delivery</li>
              <li><strong>Vercel</strong> — Application hosting and deployment</li>
            </ul>
            <p className="mt-3">
              Each of these services has their own privacy policy and data processing
              agreements. We do not sell your data to any third party.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              7. Your Rights
            </h2>
            <p>
              You have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Request access to the data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us using the information
              below.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              8. Contact
            </h2>
            <p>
              If you have any questions about this Privacy Policy or would like to
              request data deletion, please contact the service administrator.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
