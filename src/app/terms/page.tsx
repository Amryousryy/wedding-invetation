import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsOfService() {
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
          Terms of Service
        </h1>

        <p className="text-sm text-muted mb-8">
          Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>

        <div className="prose prose-sm max-w-none text-muted space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              1. Service Description
            </h2>
            <p>
              Wedding Invitation Builder provides a digital invitation creation
              service. Users can create personalized wedding, engagement, and
              katb-ketab invitation pages that are accessible via a unique URL.
              The service includes features such as RSVP tracking, photo galleries,
              countdown timers, Google Maps integration, and WhatsApp sharing.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              2. User Responsibilities
            </h2>
            <p>As a user of this service, you agree to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                Provide accurate and complete information when creating invitations
              </li>
              <li>
                Use the service in compliance with all applicable laws and regulations
              </li>
              <li>
                Not misuse the service to distribute harmful, illegal, or offensive content
              </li>
              <li>
                Not attempt to access admin areas without authorization
              </li>
              <li>
                Keep your admin login credentials secure
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              3. Content Responsibility
            </h2>
            <p>
              You are solely responsible for all content you upload to the service,
              including images, text, and music files. You represent and warrant
              that you own the rights to all uploaded content or have permission to
              use it.
            </p>
            <p className="mt-2">
              We reserve the right to remove any content that we determine, in our
              sole discretion, violates these terms or is otherwise objectionable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              4. Limitation of Liability
            </h2>
            <p>
              The service is provided &quot;as is&quot; without any warranty,
              express or implied. We do not guarantee that the service will be
              uninterrupted, secure, or error-free.
            </p>
            <p className="mt-2">
              We shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages arising from your use of the
              service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              5. Invitation Links
            </h2>
            <p>
              Invitation URLs are semi-private. Anyone with the link can access the
              invitation page. We recommend sharing the link only with invited
              guests. We are not responsible for unauthorized sharing of invitation
              links.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              6. Revisions & Delivery
            </h2>
            <p>
              Delivery times and revision limits depend on the selected package
              (Basic, Premium, or Luxury). Details are provided at the time of
              ordering. Rush delivery may be available upon request.
            </p>
            <p className="mt-2">
              Basic package delivery target: 24 hours.
              <br />
              Premium package delivery target: 48 hours.
              <br />
              Luxury package delivery target: 72 hours.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              7. Payment Terms
            </h2>
            <p>
              For the beta phase, payments are handled manually through direct
              communication. Payment terms, methods, and timelines will be agreed
              upon between the service provider and the client before the service
              is delivered.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              8. Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate access to the service
              for any user who violates these terms or engages in behavior that
              could harm the service or other users.
            </p>
            <p className="mt-2">
              Upon termination, your invitations and associated data may be removed
              from the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              9. Changes to Terms
            </h2>
            <p>
              We may update these terms from time to time. Continued use of the
              service after changes constitutes acceptance of the new terms. We
              will notify users of material changes via email or through the
              admin dashboard.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">
              10. Contact
            </h2>
            <p>
              For questions about these terms or to report a concern, please
              contact the service administrator through the contact information
              provided on the website.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
