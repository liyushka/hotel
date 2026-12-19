import { useEffect, useState } from "react";
import "./index.css";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Page5 from "./pages/Page5";

const GALLERY = [
  {
    title: "Pool & Facade",
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Suite Interior",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dining Lounge",
    url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "SPA & Relax",
    url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIES = [
  "Standard Room",
  "Deluxe Room",
  "Superior Room",
  "Junior Suite",
  "Executive Suite",
  "Presidential Suite",
];

const INITIAL_ROOMS = [
  { id: "r1", name: "Standard Horizon", category: "Standard Room", price: 145, guests: 2, beds: 1, area: 34, rating: 4.7, active: true, summary: "Лаконичный номер с рабочим столом и видом на сад.", amenities: ["Wi-Fi", "Breakfast", "AC"], photo: GALLERY[1].url },
  { id: "r2", name: "Deluxe Poolside", category: "Deluxe Room", price: 230, guests: 3, beds: 2, area: 50, rating: 4.9, active: true, summary: "Тёплый текстиль, балкон и прямой доступ к лаунжу.", amenities: ["Wi-Fi", "Pool", "SPA"], photo: GALLERY[0].url },
  { id: "r3", name: "Superior Terrace", category: "Superior Room", price: 290, guests: 3, beds: 2, area: 60, rating: 4.8, active: true, summary: "Увеличенная терраса и зона отдыха для долгих поездок.", amenities: ["Wi-Fi", "Transfer", "Lounge"], photo: GALLERY[2].url },
  { id: "r4", name: "Junior Suite Gold", category: "Junior Suite", price: 390, guests: 4, beds: 2, area: 76, rating: 4.9, active: true, summary: "Разделённая гостиная, мраморная ванная и сервис 24/7.", amenities: ["Wi-Fi", "SPA", "Pool"], photo: GALLERY[3].url },
  { id: "r5", name: "Executive Residence", category: "Executive Suite", price: 540, guests: 4, beds: 2, area: 102, rating: 5.0, active: true, summary: "Переговорная зона, трансфер и приоритетный check-in.", amenities: ["Wi-Fi", "Transfer", "SPA"], photo: GALLERY[1].url },
  { id: "r6", name: "Presidential Villa", category: "Presidential Suite", price: 990, guests: 6, beds: 3, area: 190, rating: 5.0, active: true, summary: "Максимальная приватность, две спальни и личный консьерж.", amenities: ["Wi-Fi", "Butler", "SPA", "Pool"], photo: GALLERY[0].url },
];

const INITIAL_SERVICES = [
  { id: "s1", name: "Breakfast Buffet", price: 28 },
  { id: "s2", name: "Thermal SPA", price: 65 },
  { id: "s3", name: "VIP Transfer", price: 50 },
];

const INITIAL_SETTINGS = {
  name: "ROYAL GRAND HOTEL",
  tagline: "Competition-ready hospitality portal with live availability & CRM.",
  address: "Editable in CRM Settings",
  phone: "Editable in CRM Settings",
  email: "concierge@royalgrand.example",
};

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState(() => localStorage.getItem("rgh_lang") || "ru");
  const [theme, setTheme] = useState(() => localStorage.getItem("rgh_theme") || "light");
  const [rooms, setRooms] = useState(() => loadLS("rgh_rooms_v2", INITIAL_ROOMS));
  const [services, setServices] = useState(() => loadLS("rgh_services_v2", INITIAL_SERVICES));
  const [settings, setSettings] = useState(() => loadLS("rgh_settings_v2", INITIAL_SETTINGS));
  const [favorites, setFavorites] = useState(() => loadLS("rgh_favs_v2", []));
  const [bookings, setBookings] = useState(() => loadLS("rgh_bookings_v2", []));
  const [messages, setMessages] = useState(() => loadLS("rgh_msgs_v2", []));
  const [user, setUser] = useState(() => loadLS("rgh_user_v2", null));
  const [adminOk, setAdminOk] = useState(() => localStorage.getItem("rgh_admin_v2") === "1");
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [bookingRoomId, setBookingRoomId] = useState("r1");
  const [lastConfirmation, setLastConfirmation] = useState(null);
  const [search, setSearch] = useState({ checkIn: "", checkOut: "", guests: 1 });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("rgh_theme", theme);
  }, [theme]);
  useEffect(() => localStorage.setItem("rgh_lang", lang), [lang]);
  useEffect(() => localStorage.setItem("rgh_rooms_v2", JSON.stringify(rooms)), [rooms]);
  useEffect(() => localStorage.setItem("rgh_services_v2", JSON.stringify(services)), [services]);
  useEffect(() => localStorage.setItem("rgh_settings_v2", JSON.stringify(settings)), [settings]);
  useEffect(() => localStorage.setItem("rgh_favs_v2", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("rgh_bookings_v2", JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem("rgh_msgs_v2", JSON.stringify(messages)), [messages]);
  useEffect(() => localStorage.setItem("rgh_user_v2", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("rgh_admin_v2", adminOk ? "1" : "0"), [adminOk]);

  const toggleFav = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const createBooking = (form) => {
    const today = new Date().toISOString().slice(0, 10);
    const room = rooms.find((r) => r.id === form.roomId);
    if (!room || !room.active) return { error: "Room is unavailable." };
    if (!form.checkIn || !form.checkOut || form.checkIn < today) return { error: "Past dates are not allowed." };
    const nights = Math.ceil((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000);
    if (nights <= 0) return { error: "Check-out must be after check-in." };
    if (Number(form.adults) + Number(form.children) > room.guests) return { error: "Guest limit exceeded." };

    const overlap = bookings.some(
      (b) => b.roomId === room.id && b.status !== "Cancelled" && form.checkIn < b.checkOut && b.checkIn < form.checkOut
    );
    if (overlap) return { error: "Dates overlap an existing reservation." };

    const extras = form.selectedServices.reduce((s, id) => s + (services.find((x) => x.id === id)?.price || 0), 0);
    const record = {
      id: "RGH-" + Math.floor(10000 + Math.random() * 90000),
      roomId: room.id,
      roomName: room.name,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guestName: form.guestName,
      phone: form.phone,
      email: form.email,
      status: "Pending",
      total: room.price * nights + extras,
    };

    setBookings((prev) => [record, ...prev]);
    setLastConfirmation(record);
    return { booking: record };
  };

  const cancelBooking = (id) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b)));

  return (
    <>
      <Header
        page={page}
        setPage={setPage}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        favCount={favorites.length}
        bookingsCount={bookings.length}
      />

      {page === "home" && (
        <Page1
          rooms={rooms}
          gallery={GALLERY}
          search={search}
          setSearch={setSearch}
          favorites={favorites}
          toggleFav={toggleFav}
          setPage={setPage}
          openDetails={(id) => {
            setSelectedRoomId(id);
            setPage("rooms");
          }}
          openBooking={(id) => {
            setBookingRoomId(id);
            setPage("booking");
          }}
          lang={lang}
        />
      )}

      {page === "rooms" && (
        <Page2
          rooms={rooms}
          categories={CATEGORIES}
          favorites={favorites}
          toggleFav={toggleFav}
          selectedRoomId={selectedRoomId}
          setSelectedRoomId={setSelectedRoomId}
          openBooking={(id) => {
            setBookingRoomId(id);
            setPage("booking");
          }}
          bookings={bookings}
          search={search}
          lang={lang}
        />
      )}

      {page === "booking" && (
        <Page3
          rooms={rooms}
          services={services}
          preselectedRoomId={bookingRoomId}
          search={search}
          onCreateBooking={createBooking}
          lastConfirmation={lastConfirmation}
        />
      )}

      {page === "cabinet" && (
        <Page4
          mode="cabinet"
          user={user}
          setUser={setUser}
          bookings={bookings}
          onCancelBooking={cancelBooking}
          settings={settings}
          onSendMessage={(m) => setMessages((prev) => [m, ...prev])}
        />
      )}

      {page === "about" && (
        <Page4
          mode="about"
          user={user}
          setUser={setUser}
          bookings={bookings}
          onCancelBooking={cancelBooking}
          settings={settings}
          onSendMessage={(m) => setMessages((prev) => [m, ...prev])}
        />
      )}

      {page === "admin" && (
        <Page5
          adminOk={adminOk}
          setAdminOk={setAdminOk}
          rooms={rooms}
          setRooms={setRooms}
          bookings={bookings}
          setBookings={setBookings}
          services={services}
          setServices={setServices}
          settings={settings}
          setSettings={setSettings}
        />
      )}

      <Footer settings={settings} setPage={setPage} />
    </>
  );
}