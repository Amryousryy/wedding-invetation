import Link from "next/link";

export default function InviteNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <h1 className="text-6xl font-serif text-primary mb-4">404</h1>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Invitation Not Found
        </h2>
        <p className="text-muted text-sm mb-6">
          This invitation may have been removed or is not yet published.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors text-sm"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
