"use client";

import { useState } from "react";

type FeedbackType = "general" | "bug" | "idea" | "collaborate";

interface FeedbackFormProps {
  type: FeedbackType;
  projectId?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function FeedbackForm({ type, projectId, onSuccess, onCancel }: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      type,
      projectId,
      message: formData.get("message"),
      name: formData.get("name"),
      email: formData.get("email"),
      honeypot: formData.get("fax_number"), // The hidden honeypot field
    };

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Something went wrong.");
      }

      setIsSuccess(true);
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2000);
      }
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div style={{ padding: "var(--space-sm) 0", color: "var(--color-oxide-base)" }}>
        <p className="font-mono meta-text">Received.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)", marginTop: "var(--space-xs)" }}>
      {/* Honeypot Field */}
      <input type="text" name="fax_number" className="honeypot" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor={`message-${type}`} className="form-label">MESSAGE</label>
        <textarea
          id={`message-${type}`}
          name="message"
          className="form-textarea"
          placeholder={
            type === "bug" ? "What broke?" :
            type === "idea" ? "What's the idea?" :
            type === "collaborate" ? "How can we work together?" :
            "What's on your mind?"
          }
          required
        />
      </div>

      <div style={{ display: "flex", gap: "var(--space-sm)" }}>
        <div style={{ flex: 1 }}>
          <label htmlFor={`name-${type}`} className="form-label">NAME (OPTIONAL)</label>
          <input id={`name-${type}`} name="name" type="text" className="form-input" />
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor={`email-${type}`} className="form-label">EMAIL (OPTIONAL)</label>
          <input id={`email-${type}`} name="email" type="email" className="form-input" />
        </div>
      </div>

      {error && <p className="font-mono meta-text" style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", gap: "var(--space-sm)", marginTop: "var(--space-2xs)" }}>
        <button type="submit" className="form-button" disabled={isSubmitting}>
          {isSubmitting ? "SENDING..." : "SEND"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="form-button" style={{ border: "none" }} disabled={isSubmitting}>
            CANCEL
          </button>
        )}
      </div>
    </form>
  );
}
