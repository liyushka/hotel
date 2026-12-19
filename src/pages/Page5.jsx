import { useState } from "react";

const STATUSES = ["Pending", "Confirmed", "Checked-in", "Checked-out", "Cancelled"];

export default function Page5({
  adminOk,
  setAdminOk,
  rooms,
  setRooms,
  bookings,
  setBookings,
  services,
  setServices,
  settings,
  setSettings,
}) {
  const [tab, setTab] = useState("Dashboard");
  const [creds, setCreds] = useState({ login: "", pass: "" });
  const [error, setError] = useState("");
  const [newRoom, setNewRoom] = useState({ name: "", category: "Deluxe Room", price: 250, guests: 2, beds: 1, area: 45 });

  if (!adminOk) {
    return (
      <main className="rgh-wrap">
        <form
          className="rgh-panel"
          style={{ maxWidth: 420, display: "grid", gap: 10 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (creds.login === "salom" && creds.pass === "0000") {
              setAdminOk(true);
              setError("");
            } else {
              setError("Invalid demo credentials.");
            }
          }}
        >
          <h2 style={{ margin: 0 }}>CRM Login (Demo)</h2>
          <input className="rgh-input" placeholder="Login" value={creds.login} onChange={(e) => setCreds({ ...creds, login: e.target.value })} />
          <input className="rgh-input" type="password" placeholder="Password" value={creds.pass} onChange={(e) => setCreds({ ...creds, pass: e.target.value })} />
          {error && <div style={{ color: "#B91C1C", fontWeight: 700 }}>{error}</div>}
          <button className="rgh-btn" type="submit">Enter CRM</button>
        </form>
      </main>
    );
  }

  const revenue = bookings.filter((b) => b.status !== "Cancelled").reduce((s, b) => s + b.total, 0);
  const activeRooms = rooms.filter((r) => r.active).length;

  return (
    <main className="rgh-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Dashboard", "Rooms", "Bookings", "Services", "Settings"].map((t) => (
            <button key={t} className={tab === t ? "rgh-btn" : "rgh-btn-ghost"} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <button className="rgh-btn-ghost" onClick={() => setAdminOk(false)}>Logout</button>
      </div>

      {tab === "Dashboard" && (
        <div className="rgh-grid-4">
          <div className="rgh-panel"><strong>Active Rooms</strong><div style={{ fontSize: 28, fontWeight: 800 }}>{activeRooms}</div></div>
          <div className="rgh-panel"><strong>Bookings</strong><div style={{ fontSize: 28, fontWeight: 800 }}>{bookings.length}</div></div>
          <div className="rgh-panel"><strong>Revenue</strong><div style={{ fontSize: 28, fontWeight: 800, color: "var(--resort)" }}>${revenue}</div></div>
          <div className="rgh-panel"><strong>Services</strong><div style={{ fontSize: 28, fontWeight: 800 }}>{services.length}</div></div>
        </div>
      )}

      {tab === "Rooms" && (
        <div style={{ display: "grid", gap: 12 }}>
          <form
            className="rgh-panel"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!newRoom.name.trim()) return;
              setRooms((prev) => [
                ...prev,
                {
                  ...newRoom,
                  id: "rm-" + Date.now(),
                  rating: 4.8,
                  active: true,
                  amenities: ["Wi-Fi", "Breakfast"],
                  summary: "Added in CRM.",
                  photo: rooms[0].photo,
                },
              ]);
              setNewRoom({ ...newRoom, name: "" });
            }}
          >
            <input className="rgh-input" placeholder="Room name" value={newRoom.name} onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })} />
            <input className="rgh-input" type="number" value={newRoom.price} onChange={(e) => setNewRoom({ ...newRoom, price: Number(e.target.value) })} />
            <button className="rgh-btn-teal" type="submit">+ Add Room</button>
          </form>

          {rooms.map((r) => (
            <div className="rgh-panel" key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <div><strong>{r.name}</strong> · {r.category} · ${r.price}/night</div>
              <button className="rgh-btn-ghost" onClick={() => setRooms((prev) => prev.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)))}>
                {r.active ? "Disable" : "Enable"}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "Bookings" && (
        <div style={{ display: "grid", gap: 10 }}>
          {bookings.length === 0 && <div className="rgh-panel">No bookings yet.</div>}
          {bookings.map((b) => (
            <div className="rgh-panel" key={b.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <div><strong>#{b.id}</strong> · {b.guestName} · {b.roomName} · ${b.total}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {STATUSES.map((st) => (
                  <button
                    key={st}
                    className={b.status === st ? "rgh-btn" : "rgh-btn-ghost"}
                    onClick={() => setBookings((prev) => prev.map((x) => (x.id === b.id ? { ...x, status: st } : x)))}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Services" && (
        <div className="rgh-grid-3">
          {services.map((s) => (
            <div className="rgh-panel" key={s.id}>
              <strong>{s.name}</strong>
              <div style={{ color: "var(--resort)", fontWeight: 700 }}>${s.price}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "Settings" && (
        <div className="rgh-panel" style={{ display: "grid", gap: 10 }}>
          <input className="rgh-input" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} placeholder="Address" />
          <input className="rgh-input" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} placeholder="Phone" />
          <input className="rgh-input" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} placeholder="Email" />
        </div>
      )}
    </main>
  );
}