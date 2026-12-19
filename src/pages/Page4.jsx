import { useState } from "react";

export default function Page4({
  mode,
  user,
  setUser,
  bookings,
  onCancelBooking,
  settings,
  onSendMessage,
}) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [msg, setMsg] = useState({ sender: "", text: "" });
  const [sent, setSent] = useState(false);

  if (mode === "about") {
    return (
      <main className="rgh-wrap" style={{ display: "grid", gap: 18 }}>
        <section className="rgh-panel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          <div>
            <span className="rgh-tag">HERITAGE & SERVICE</span>
            <h2>ROYAL GRAND HOTEL</h2>
            <p style={{ lineHeight: 1.6, color: "var(--muted)" }}>
              Конкурсный гостиничный портал с прозрачной тарификацией, защитой от двойного бронирования и CRM-управлением.
            </p>
            <div><strong>Address:</strong> {settings.address}</div>
            <div><strong>Phone:</strong> {settings.phone}</div>
            <div><strong>Email:</strong> {settings.email}</div>
          </div>
          <form
            style={{ display: "grid", gap: 10 }}
            onSubmit={(e) => {
              e.preventDefault();
              onSendMessage(msg);
              setSent(true);
              setMsg({ sender: "", text: "" });
            }}
          >
            <h3 style={{ margin: 0 }}>Concierge Inquiry</h3>
            <input className="rgh-input" required placeholder="Your email" value={msg.sender} onChange={(e) => setMsg({ ...msg, sender: e.target.value })} />
            <textarea className="rgh-input" rows="3" required placeholder="Message" value={msg.text} onChange={(e) => setMsg({ ...msg, text: e.target.value })} />
            <button className="rgh-btn-teal" type="submit">Send Inquiry</button>
            {sent && <div style={{ color: "var(--resort)", fontWeight: 700 }}>Saved locally.</div>}
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="rgh-wrap" style={{ display: "grid", gap: 18 }}>
      {!user ? (
        <form
          className="rgh-panel"
          style={{ maxWidth: 460, display: "grid", gap: 10 }}
          onSubmit={(e) => {
            e.preventDefault();
            setUser({ name: name || "Guest", email });
          }}
        >
          <h2 style={{ margin: 0 }}>Guest Cabinet (Local Demo Auth)</h2>
          <input className="rgh-input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="rgh-input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="rgh-btn" type="submit">Sign In</button>
        </form>
      ) : (
        <>
          <div className="rgh-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <strong>{user.name}</strong> · {user.email}
            </div>
            <button className="rgh-btn-ghost" onClick={() => setUser(null)}>Sign Out</button>
          </div>

          <div className="rgh-grid-3">
            {bookings.filter((b) => b.email === user.email).map((b) => (
              <div className="rgh-panel" key={b.id}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>#{b.id}</strong>
                  <span className="rgh-tag">{b.status}</span>
                </div>
                <div style={{ marginTop: 8 }}>{b.roomName}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{b.checkIn} → {b.checkOut} · ${b.total}</div>
                {b.status !== "Cancelled" && (
                  <button className="rgh-btn-ghost" style={{ marginTop: 10 }} onClick={() => onCancelBooking(b.id)}>
                    Cancel Booking
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}