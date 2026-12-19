import { useMemo, useState } from "react";
import Card from "../components/Card";

export default function Page2({
  rooms,
  categories,
  favorites,
  toggleFav,
  selectedRoomId,
  setSelectedRoomId,
  openBooking,
  bookings,
  search,
  lang,
}) {
  const [category, setCategory] = useState("ALL");
  const [maxPrice, setMaxPrice] = useState(1200);
  const [minRating, setMinRating] = useState(4.5);

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) || null;

  const isFree = (roomId) => {
    if (!search.checkIn || !search.checkOut) return true;
    return !bookings.some(
      (b) =>
        b.roomId === roomId &&
        b.status !== "Cancelled" &&
        search.checkIn < b.checkOut &&
        b.checkIn < search.checkOut
    );
  };

  const list = useMemo(
    () =>
      rooms.filter(
        (r) =>
          r.active &&
          (category === "ALL" || r.category === category) &&
          r.price <= maxPrice &&
          r.rating >= minRating &&
          r.guests >= search.guests &&
          isFree(r.id)
      ),
    [rooms, category, maxPrice, minRating, search, bookings]
  );

  const labels = {
    guests: lang === "en" ? "guests" : lang === "uz" ? "mehmon" : "гостей",
    beds: lang === "en" ? "beds" : lang === "uz" ? "karavot" : "кроватей",
    book: lang === "en" ? "Book Now" : lang === "uz" ? "Band qilish" : "Забронировать",
    details: lang === "en" ? "Details" : lang === "uz" ? "Batafsil" : "Детали",
  };

  return (
    <main className="rgh-wrap">
      {selectedRoom && (
        <section className="rgh-panel" style={{ marginBottom: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          <div style={{ borderRadius: 12, overflow: "hidden", minHeight: 240 }}>
            <img src={selectedRoom.photo} alt={selectedRoom.name} />
          </div>
          <div>
            <span className="rgh-tag">{selectedRoom.category}</span>
            <h2 style={{ margin: "10px 0 6px" }}>{selectedRoom.name}</h2>
            <p style={{ margin: "0 0 12px", color: "var(--muted)" }}>{selectedRoom.summary}</p>
            <div style={{ fontSize: 14, lineHeight: 1.8 }}>
              <div><strong>Rate:</strong> ${selectedRoom.price} / night · {selectedRoom.area} m²</div>
              <div><strong>Amenities:</strong> {selectedRoom.amenities.join(" · ")}</div>
              <div><strong>Check-in / Out:</strong> 14:00 / 12:00</div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <button className="rgh-btn" onClick={() => openBooking(selectedRoom.id)}>Book This Room</button>
              <button className="rgh-btn-ghost" onClick={() => setSelectedRoomId(null)}>Close</button>
            </div>
          </div>
        </section>
      )}

      <div className="rgh-panel" style={{ marginBottom: 18, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        <select className="rgh-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="ALL">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <label style={{ fontSize: 12 }}>
          Max Price: ${maxPrice}
          <input type="range" min="120" max="1200" step="20" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ width: "100%" }} />
        </label>
        <select className="rgh-select" value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
          <option value={4.5}>Rating 4.5+</option>
          <option value={4.8}>Rating 4.8+</option>
          <option value={4.9}>Rating 4.9+</option>
        </select>
      </div>

      <div className="rgh-grid-3">
        {list.map((room) => (
          <Card
            key={room.id}
            room={room}
            isFav={favorites.includes(room.id)}
            onToggleFav={toggleFav}
            onDetails={(id) => setSelectedRoomId(id)}
            onBook={openBooking}
            labels={labels}
          />
        ))}
      </div>
    </main>
  );
}