import { useState } from "react";

export default function Page3({
  rooms,
  services,
  preselectedRoomId,
  search,
  onCreateBooking,
  lastConfirmation,
}) {
  const [form, setForm] = useState({
    roomId: preselectedRoomId || rooms[0]?.id || "",
    checkIn: search.checkIn || "",
    checkOut: search.checkOut || "",
    adults: search.guests || 2,
    children: 0,
    guestName: "",
    phone: "",
    email: "",
    paymentMethod: "Pay at Hotel",
    selectedServices: [],
    comment: "",
  });
  const [error, setError] = useState("");

  const toggleService = (id) => {
    setForm((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(id)
        ? prev.selectedServices.filter((x) => x !== id)
        : [...prev.selectedServices, id],
    }));
  };

  const room = rooms.find((r) => r.id === form.roomId) || rooms[0];
  const nights =
    form.checkIn && form.checkOut
      ? Math.max(0, Math.ceil((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000))
      : 0;
  const extras = form.selectedServices.reduce((sum, id) => {
    const s = services.find((item) => item.id === id);
    return sum + (s ? s.price : 0);
  }, 0);
  const total = (room ? room.price * nights : 0) + extras;

  const submit = (e) => {
    e.preventDefault();
    const res = onCreateBooking(form);
    if (res.error) setError(res.error);
    else setError("");
  };

  return (
    <main className="rgh-wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
      <form className="rgh-panel" onSubmit={submit} style={{ display: "grid", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Reservation Engine</h2>
        <select className="rgh-select" value={form.roomId} onChange={(e) => setForm({ ...form, roomId: e.target.value })}>
          {rooms.map((r) => <option key={r.id} value={r.id}>{r.name} — ${r.price}/night</option>)}
        </select>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <input className="rgh-input" type="date" required value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} />
          <input className="rgh-input" type="date" required value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <input className="rgh-input" type="number" min="1" value={form.adults} onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })} placeholder="Adults" />
          <input className="rgh-input" type="number" min="0" value={form.children} onChange={(e) => setForm({ ...form, children: Number(e.target.value) })} placeholder="Children" />
        </div>

        <input className="rgh-input" required placeholder="Full Name" value={form.guestName} onChange={(e) => setForm({ ...form, guestName: e.target.value })} />
        <input className="rgh-input" required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="rgh-input" type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              className={form.selectedServices.includes(s.id) ? "rgh-btn-teal" : "rgh-btn-ghost"}
              onClick={() => toggleService(s.id)}
            >
              {s.name} (+${s.price})
            </button>
          ))}
        </div>

        <select className="rgh-select" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
          <option value="Pay at Hotel">Pay at Hotel</option>
          <option value="Online Payment">Online Payment (Gateway not connected)</option>
        </select>

        {form.paymentMethod === "Online Payment" && (
          <div style={{ fontSize: 13, color: "var(--resort)", fontWeight: 600 }}>
            Online payment provider is not connected yet; booking stays Unpaid.
          </div>
        )}

        {error && <div style={{ color: "#B91C1C", fontWeight: 700 }}>{error}</div>}
        <button className="rgh-btn" type="submit">Confirm Reservation</button>
      </form>

      <aside className="rgh-panel" style={{ alignSelf: "start" }}>
        <h3 style={{ marginTop: 0 }}>Live Calculation</h3>
        <div>Room: <strong>{room?.name}</strong></div>
        <div>Nights: <strong>{nights}</strong></div>
        <div>Extras: <strong>${extras}</strong></div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--resort)", marginTop: 10 }}>Total: ${total}</div>

        {lastConfirmation && (
          <div className="rgh-panel" style={{ marginTop: 16, background: "var(--surface-2)" }}>
            <strong>Confirmed #{lastConfirmation.id}</strong>
            <div>{lastConfirmation.roomName} · {lastConfirmation.status}</div>
            <div>{lastConfirmation.checkIn} → {lastConfirmation.checkOut} · ${lastConfirmation.total}</div>
          </div>
        )}
      </aside>
    </main>
  );
}