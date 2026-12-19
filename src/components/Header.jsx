const NAV_ITEMS = [
  { id: "home", ru: "Главная", en: "Home", uz: "Bosh sahifa" },
  { id: "rooms", ru: "Номера", en: "Rooms", uz: "Xonalar" },
  { id: "booking", ru: "Бронь", en: "Booking", uz: "Bron" },
  { id: "cabinet", ru: "Кабинет", en: "Account", uz: "Kabinet" },
  { id: "about", ru: "О нас & Контакты", en: "About & Contact", uz: "Biz & Aloqa" },
  { id: "admin", ru: "CRM", en: "Admin", uz: "CRM" },
];

export default function Header({
  page,
  setPage,
  lang,
  setLang,
  theme,
  setTheme,
  favCount,
  bookingsCount,
}) {
  return (
    <header className="rgh-header">
      <div className="rgh-header-inner">
        <button
          onClick={() => setPage("home")}
          style={{ background: "transparent", border: 0, padding: 0, cursor: "pointer", textAlign: "left" }}
        >
          <div className="rgh-brand">ROYAL GRAND HOTEL</div>
          <div style={{ fontSize: 11, color: "var(--sand)" }}>5★ RESORT & RESIDENCES</div>
        </button>

        <nav className="rgh-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => setPage(item.id)}
            >
              {item[lang] || item.ru}
              {item.id === "rooms" && favCount > 0 ? ` (${favCount})` : ""}
              {item.id === "cabinet" && bookingsCount > 0 ? ` (${bookingsCount})` : ""}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select
            className="rgh-select"
            style={{ width: "auto", padding: "6px 10px", background: "#17263B", color: "#F5F1E9" }}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="ru">RU</option>
            <option value="en">EN</option>
            <option value="uz">UZ</option>
          </select>
          <button
            className="rgh-btn-ghost"
            style={{ color: "#F5F1E9", borderColor: "#C6A46A" }}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </header>
  );
}