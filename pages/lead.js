import { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      // For now just log to the server console
      // In a real app you might post to an API or external CRM
      console.log("Lead submitted", form);
      setStatus("Thanks! We'll be in touch soon.");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f5f5f7",
      padding: "24px",
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          borderRadius: "12px",
          padding: "24px 24px 20px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.12)",
        }}
      >
        <h1 style={{ margin: 0, marginBottom: "4px", fontSize: "24px" }}>Get in touch</h1>
        <p style={{ margin: 0, marginBottom: "20px", color: "#64748b", fontSize: "14px" }}>
          Share a few details and we'll follow up shortly.
        </p>

        <label style={{ display: "block", fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>
          Name
        </label>
        <input
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          style={{
            width: "100%",
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "12px",
            fontSize: "14px",
          }}
        />

        <label style={{ display: "block", fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>
          Work email
        </label>
        <input
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@company.com"
          style={{
            width: "100%",
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "12px",
            fontSize: "14px",
          }}
        />

        <label style={{ display: "block", fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>
          Company
        </label>
        <input
          name="company"
          type="text"
          value={form.company}
          onChange={handleChange}
          placeholder="Acme Inc."
          style={{
            width: "100%",
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "12px",
            fontSize: "14px",
          }}
        />

        <label style={{ display: "block", fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>
          What are you looking for?
        </label>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your project, timeline, or goals."
          style={{
            width: "100%",
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "16px",
            fontSize: "14px",
            resize: "vertical",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: "999px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontWeight: 600,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>

        {status && (
          <p style={{ marginTop: "10px", fontSize: "13px", color: "#0f172a" }}>{status}</p>
        )}

        <p style={{ marginTop: "14px", fontSize: "11px", color: "#94a3b8" }}>
          By submitting, you agree that we may contact you about our services.
        </p>
      </form>
    </div>
  );
}

