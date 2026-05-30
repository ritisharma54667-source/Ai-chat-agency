import { useState } from "react";
import { createLead } from "../services/leadsApi";

export default function LeadForm({ source = "website", onSuccess }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", text: "" });

    const cleanedPhone = phone.replace(/\s+/g, "");
    if (!cleanedPhone || cleanedPhone.length < 8) {
      setStatus({ type: "error", text: "Please enter a valid phone number." });
      return;
    }
    if (!message.trim()) {
      setStatus({ type: "error", text: "Please tell us what you need help with." });
      return;
    }

    setIsSubmitting(true);
    try {
      await createLead({
        name: name.trim(),
        phone: cleanedPhone,
        email: email.trim(),
        message: message.trim(),
        source
      });

      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setStatus({
        type: "success",
        text: "Thank you! Our team will contact you on WhatsApp within 24 hours."
      });
      onSuccess?.();
    } catch {
      setStatus({
        type: "error",
        text: "Something went wrong. Please try again or use the chat widget."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label className="label">
        Full name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          required
        />
      </label>

      <label className="label">
        Phone number (WhatsApp)
        <input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="e.g. 9876543210"
          inputMode="tel"
          required
        />
      </label>

      <label className="label">
        Email (optional)
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
        />
      </label>

      <label className="label">
        How can we help?
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us about your business and what you want to automate..."
          rows={4}
          required
        />
      </label>

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Get free consultation"}
      </button>

      {status.text ? (
        <div className={`form-status ${status.type}`}>{status.text}</div>
      ) : null}
    </form>
  );
}
