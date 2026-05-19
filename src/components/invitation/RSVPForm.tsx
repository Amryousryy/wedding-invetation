"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RSVPFormProps {
  invitationId: string;
}

export function RSVPForm({ invitationId }: RSVPFormProps) {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState("attending");
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError("Please enter your name");
      return;
    }
    if (guestsCount < 1) {
      setError("At least 1 guest");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId,
          guestName: guestName.trim(),
          phone,
          attendanceStatus,
          guestsCount,
          message: message.trim(),
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSubmitted(true);
      } else {
        setError(json.message || "Failed to submit RSVP");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Thank You!
        </h3>
        <p className="text-muted text-sm">
          Your response has been recorded.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="rsvp-name" className="block text-sm font-medium text-foreground mb-1.5">
          Your Name *
        </label>
        <input
          id="rsvp-name"
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          placeholder="Enter your name"
          required
        />
      </div>

      <div>
        <label htmlFor="rsvp-phone" className="block text-sm font-medium text-foreground mb-1.5">
          Phone (optional)
        </label>
        <input
          id="rsvp-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          placeholder="+201234567890"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          Will you attend? *
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: "attending", label: "Attending" },
            { value: "maybe", label: "Maybe" },
            { value: "not_attending", label: "Not Attending" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setAttendanceStatus(opt.value)}
              className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                attendanceStatus === opt.value
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white/80 backdrop-blur-sm border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="rsvp-guests" className="block text-sm font-medium text-foreground mb-1.5">
          Number of Guests
        </label>
        <input
          id="rsvp-guests"
          type="number"
          min={1}
          max={20}
          value={guestsCount}
          onChange={(e) => setGuestsCount(Number(e.target.value))}
          className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      <div>
        <label htmlFor="rsvp-message" className="block text-sm font-medium text-foreground mb-1.5">
          Message (optional)
        </label>
        <textarea
          id="rsvp-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[80px] resize-y"
          placeholder="Write a message for the couple..."
          rows={3}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500 text-center">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-primary text-white rounded-xl font-medium text-sm hover:bg-primary/90 transition-all disabled:opacity-50 cursor-pointer"
      >
        {loading ? "Submitting..." : "Confirm Attendance"}
      </button>
    </form>
  );
}
