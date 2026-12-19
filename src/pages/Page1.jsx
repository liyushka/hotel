import Card from "../components/Card";

export default function Page1({
  rooms,
  gallery,
  search,
  setSearch,
  favorites,
  toggleFav,
  setPage,
  openDetails,
  openBooking,
  lang,
}) {
  const labels = {
    guests: lang === "en" ? "guests" : lang === "uz" ? "mehmon" : "гостей",
    beds: lang === "en" ? "beds" : lang === "uz" ? "karavot" : "кроватей",
    book: lang === "en" ? "Book Now" : lang === "uz" ? "Band qilish" : "Забронировать",
    details: lang === "en" ? "Details" : lang === "uz" ? "Batafsil" : "Детали",
  };

  return (
    <main>
      <section className="rgh-hero">
        <div className="rgh-hero-grid">
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
            <div>
              <span className="rgh-tag" style={{ background: "#1D7874", color: "#FFFFFF" }}>
                COMPETITION EDITION · 5★
              </span>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", margin: "12px 0 8px", lineHeight: 1.05 }}>
                ROYAL GRAND HOTEL
              </h1>
              <p style={{ margin: 0, color: "var(--sand)", fontSize: 16, lineHeight: 1.55 }}>
                Курортная архитектура, панорамный бассейн, мгновенная проверка доступности и живое управление загрузкой.
              </p>
            </div>

            <form
              className="rgh-panel"
              style={{ color: "var(--text)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}
              onSubmit={(e) => {
                e.preventDefault();
                setPage("rooms");
              }}
            >
              <label style={{ fontSize: 12 }}>
                Check-in
                <input className="rgh-input" type="date" value={search.checkIn} onChange={(e) => setSearch({ ...search, checkIn: e.target.value })} />
              </label>
              <label style={{ fontSize: 12 }}>
                Check-out
                <input className="rgh-input" type="date" value={search.checkOut} onChange={(e) => setSearch({ ...search, checkOut: e.target.value })} />
              </label>
              <label style={{ fontSize: 12 }}>
                Guests
                <input className="rgh-input" type="number" min="1" max="6" value={search.guests} onChange={(e) => setSearch({ ...search, guests: Number(e.target.value) || 1 })} />
              </label>
              <button className="rgh-btn" type="submit" style={{ alignSelf: "end" }}>
                Find Rooms
              </button>
            </form>

            <div className="rgh-grid-4">
              <div className="rgh-panel" style={{ background: "#203552", color: "#FFFFFF", borderColor: "#C6A46A", padding: 12 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#C6A46A" }}>148</div>
                <div style={{ fontSize: 12 }}>Suites & Villas</div>
              </div>
              <div className="rgh-panel" style={{ background: "#1D7874", color: "#FFFFFF", borderColor: "#1D7874", padding: 12 }}>
                <div style={{ fontSize: 22, fontWeight: 800 }}>4.96/5</div>
                <div style={{ fontSize: 12 }}>Guest Index</div>
              </div>
              <div className="rgh-panel" style={{ background: "#203552", color: "#FFFFFF", borderColor: "#C6A46A", padding: 12 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#C6A46A" }}>24/7</div>
                <div style={{ fontSize: 12 }}>Concierge & SPA</div>
              </div>
              <div className="rgh-panel" style={{ background: "#203552", color: "#FFFFFF", borderColor: "#C6A46A", padding: 12 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#C6A46A" }}>3 Langs</div>
                <div style={{ fontSize: 12 }}>UZ · RU · EN</div>
              </div>
            </div>
          </div>

          <div>
            <div className="rgh-hero-photo">
              <img src={gallery[0].url} alt={gallery[0].title} />
            </div>
            <div className="rgh-photo-strip">
              {gallery.slice(1, 4).map((item) => (
                <img key={item.title} src={item.url} alt={item.title} title={item.title} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rgh-wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
          <h2 style={{ margin: 0 }}>Signature Rooms</h2>
          <button className="rgh-btn-ghost" onClick={() => setPage("rooms")}>All 6 Categories →</button>
        </div>
        <div className="rgh-grid-3">
          {rooms.slice(0, 3).map((room) => (
            <Card
              key={room.id}
              room={room}
              isFav={favorites.includes(room.id)}
              onToggleFav={toggleFav}
              onDetails={openDetails}
              onBook={openBooking}
              labels={labels}
            />
          ))}
        </div>
      </section>
    </main>
  );
}