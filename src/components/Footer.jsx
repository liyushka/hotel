export default function Footer({ settings, setPage }) {
  return (
    <footer className="rgh-footer">
      <div className="rgh-wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
        <div>
          <div className="rgh-brand" style={{ marginBottom: 8 }}>{settings.name}</div>
          <p style={{ margin: 0, fontSize: 13, color: "var(--sand)", lineHeight: 1.5 }}>
            {settings.tagline}
          </p>
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.8 }}>
          <div><strong>Address:</strong> {settings.address}</div>
          <div><strong>Phone:</strong> {settings.phone}</div>
          <div><strong>Email:</strong> {settings.email}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
          <button className="rgh-btn" onClick={() => setPage("booking")}>Book a Room</button>
          <button className="rgh-btn-ghost" style={{ color: "#F5F1E9" }} onClick={() => setPage("admin")}>
            CRM / Settings
          </button>
        </div>
      </div>
    </footer>
  );
}