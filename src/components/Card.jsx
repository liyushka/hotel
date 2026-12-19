export default function Card({
  room,
  isFav,
  onToggleFav,
  onDetails,
  onBook,
  labels,
}) {
  return (
    <article className="rgh-panel" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "relative", height: 205 }}>
        <img src={room.photo} alt={room.name} />
        <span
          className="rgh-tag"
          style={{ position: "absolute", top: 12, left: 12, background: "#17263B", color: "#F5F1E9" }}
        >
          {room.category}
        </span>
        <span
          className="rgh-tag"
          style={{ position: "absolute", top: 12, right: 12, background: "#C6A46A", color: "#17263B" }}
        >
          ★ {room.rating}
        </span>
      </div>

      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>{room.name}</h3>
          <strong style={{ color: "var(--resort)", fontSize: 18 }}>${room.price}</strong>
        </div>

        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14, lineHeight: 1.45 }}>
          {room.summary}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, fontSize: 12 }}>
          <span className="rgh-tag">{room.area} m²</span>
          <span className="rgh-tag">{room.guests} {labels.guests}</span>
          <span className="rgh-tag">{room.beds} {labels.beds}</span>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 6, flexWrap: "wrap" }}>
          <button className="rgh-btn" style={{ flex: 1 }} onClick={() => onBook(room.id)}>
            {labels.book}
          </button>
          <button className="rgh-btn-ghost" onClick={() => onDetails(room.id)}>
            {labels.details}
          </button>
          <button className="rgh-btn-teal" onClick={() => onToggleFav(room.id)} aria-label="Favorite">
            {isFav ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}