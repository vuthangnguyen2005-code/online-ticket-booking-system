import { useState, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Home, Ticket, BarChart2, Menu, X, MapPin, Calendar, Users,
  CreditCard, Banknote, Package, CheckCircle, AlertCircle,
  Download, FileText, Search, Bell, User, ArrowLeft, Star, Clock,
  Phone, Mail, ChevronUp, ChevronDown,
} from "lucide-react";

type Page = "home" | "booking" | "payment" | "delivery" | "cash" | "fund" | "report";

interface Show {
  id: number;
  title: string;
  date: string;
  venue: string;
  image: string;
  genre: string;
  duration: string;
  rating: number;
}

interface Seat {
  id: string;
  row: string;
  number: number;
  status: "available" | "sold" | "selected";
  category: string;
  price: number;
}

interface Order {
  id: string;
  customer: string;
  address: string;
  tickets: number;
  status: "pending" | "delivered" | "refused";
  amount: number;
}

const shows: Show[] = [
  {
    id: 1,
    title: "Hồ Thiên Nga — Ballet Kinh Điển",
    date: "2026-07-01",
    venue: "Nhà hát Lớn Hà Nội",
    image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&h=400&fit=crop&auto=format",
    genre: "Ballet",
    duration: "2h 30m",
    rating: 4.8,
  },
  {
    id: 2,
    title: "Gala Nhạc Cổ Điển Vienna",
    date: "2026-07-05",
    venue: "Nhà hát Thành phố HCM",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&h=400&fit=crop&auto=format",
    genre: "Nhạc cổ điển",
    duration: "3h 00m",
    rating: 4.9,
  },
  {
    id: 3,
    title: "Vở Opera Madama Butterfly",
    date: "2026-07-08",
    venue: "Nhà hát Lớn Hà Nội",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop&auto=format",
    genre: "Opera",
    duration: "2h 45m",
    rating: 4.7,
  },
  {
    id: 4,
    title: "Đêm Dân Ca Quan Họ Bắc Ninh",
    date: "2026-07-10",
    venue: "Trung tâm Nghệ thuật Bắc Ninh",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop&auto=format",
    genre: "Dân ca",
    duration: "2h 00m",
    rating: 4.6,
  },
  {
    id: 5,
    title: "Múa Rối Nước Truyền Thống",
    date: "2026-07-12",
    venue: "Nhà hát Múa Rối Thăng Long",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop&auto=format",
    genre: "Múa rối",
    duration: "1h 30m",
    rating: 4.5,
  },
  {
    id: 6,
    title: "Concerto Mùa Hè 2026",
    date: "2026-07-15",
    venue: "Nhà hát Hòa Bình TP.HCM",
    image: "https://images.unsplash.com/photo-1470019693664-1d202d2c0907?w=600&h=400&fit=crop&auto=format",
    genre: "Hòa nhạc",
    duration: "2h 15m",
    rating: 4.8,
  },
];

const SOLD_SEATS = new Set([
  "A3","A7","A11","B2","B5","B9","C1","C4","C8","C12",
  "D3","D6","D10","E2","E7","F1","F5","F9",
]);

function generateSeats(): Seat[] {
  const rows = ["A","B","C","D","E","F"];
  return rows.flatMap(row =>
    Array.from({ length: 12 }, (_, i) => {
      const num = i + 1;
      const id = `${row}${num}`;
      const isVip = row === "A" || row === "B";
      const isMid = row === "C" || row === "D";
      return {
        id,
        row,
        number: num,
        status: SOLD_SEATS.has(id) ? "sold" : "available",
        category: isVip ? "VIP" : isMid ? "Thường 1" : "Thường 2",
        price: isVip ? 500000 : isMid ? 350000 : 200000,
      };
    })
  );
}

const DELIVERY_ORDERS: Order[] = [
  { id:"DH-2026-001", customer:"Nguyễn Văn An", address:"123 Phố Huế, Hai Bà Trưng, Hà Nội", tickets:2, status:"pending", amount:1000000 },
  { id:"DH-2026-002", customer:"Trần Thị Bích", address:"45 Lê Lợi, Quận 1, TP.HCM", tickets:4, status:"pending", amount:2000000 },
  { id:"DH-2026-003", customer:"Phạm Minh Châu", address:"78 Trần Phú, Ba Đình, Hà Nội", tickets:1, status:"delivered", amount:500000 },
  { id:"DH-2026-004", customer:"Lê Thị Dung", address:"12 Nguyễn Huệ, Quận 1, TP.HCM", tickets:3, status:"refused", amount:1500000 },
  { id:"DH-2026-005", customer:"Hoàng Văn Em", address:"56 Kim Mã, Ba Đình, Hà Nội", tickets:2, status:"pending", amount:700000 },
];

const CASH_ORDERS = [
  { id:"DH-2026-006", customer:"Vũ Thị Phương", amount:1400000 },
  { id:"DH-2026-007", customer:"Đặng Văn Quang", amount:600000 },
  { id:"DH-2026-008", customer:"Bùi Thị Rạng", amount:1000000 },
];

const FUND_ITEMS = [
  { id:"DH-2026-001", show:"Hồ Thiên Nga", amount:1000000, date:"20/06/2026" },
  { id:"DH-2026-003", show:"Gala Vienna", amount:500000, date:"21/06/2026" },
  { id:"DH-2026-006", show:"Madama Butterfly", amount:1400000, date:"22/06/2026" },
  { id:"DH-2026-007", show:"Dân Ca Quan Họ", amount:600000, date:"23/06/2026" },
  { id:"DH-2026-008", show:"Múa Rối Nước", amount:1000000, date:"24/06/2026" },
];

const REVENUE_DATA = [
  { show:"Hồ Thiên Nga", revenue:45000000, tickets:90 },
  { show:"Gala Vienna", revenue:63000000, tickets:126 },
  { show:"Madama Butterfly", revenue:38500000, tickets:77 },
  { show:"Dân Ca QH", revenue:28000000, tickets:56 },
  { show:"Múa Rối", revenue:22500000, tickets:45 },
  { show:"Concerto 2026", revenue:51000000, tickets:102 },
];

const MONTHLY_DATA = [
  { month:"T1", revenue:85000000 },
  { month:"T2", revenue:72000000 },
  { month:"T3", revenue:98000000 },
  { month:"T4", revenue:110000000 },
  { month:"T5", revenue:95000000 },
  { month:"T6", revenue:125000000 },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("vi-VN", { style:"currency", currency:"VND" }).format(n);

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("vi-VN", { weekday:"long", year:"numeric", month:"long", day:"numeric" });

const getDow = (d: string) => new Date(d).getDay();

const GENRE_FILTERS = ["Tất cả","Ballet","Opera","Nhạc cổ điển","Dân ca","Múa rối","Hòa nhạc"];

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [show, setShow] = useState<Show | null>(null);
  const [seats, setSeats] = useState<Seat[]>(generateSeats());
  const [selected, setSelected] = useState<string[]>([]);
  const [payMethod, setPayMethod] = useState<"card"|"cash">("card");
  const [card, setCard] = useState({ number:"", name:"", expiry:"", cvv:"" });
  const [paid, setPaid] = useState(false);
  const [orders, setOrders] = useState<Order[]>(DELIVERY_ORDERS);
  const [cashIn, setCashIn] = useState<Record<string,string>>({});
  const [cashDone, setCashDone] = useState<Set<string>>(new Set());
  const [fundDone, setFundDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("Tất cả");

  const isWed = show ? getDow(show.date) === 3 : false;
  const discount = isWed ? 0.3 : 0;

  const selData = useMemo(() => seats.filter(s => selected.includes(s.id)), [seats, selected]);
  const subtotal = selData.reduce((a, s) => a + s.price, 0);
  const discAmt = Math.round(subtotal * discount);
  const total = subtotal - discAmt;

  const orderId = useMemo(() => `DH-2026-${String(Date.now()).slice(-3)}`, []);

  const toggleSeat = (id: string) => {
    const s = seats.find(x => x.id === id);
    if (!s || s.status === "sold") return;
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const bookShow = (s: Show) => {
    setShow(s);
    setSeats(generateSeats());
    setSelected([]);
    setPaid(false);
    setPage("booking");
  };

  const doDelivery = (id: string, action: "delivered"|"refused") =>
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: action } : o));

  const filtered = shows.filter(s => {
    const matchQ = s.title.toLowerCase().includes(query.toLowerCase());
    const matchG = genre === "Tất cả" || s.genre === genre;
    return matchQ && matchG;
  });

  const nav = [
    { id:"home" as Page, label:"Trang chủ", icon:Home },
    { id:"booking" as Page, label:"Chương trình & Đặt vé", icon:Ticket },
    { id:"delivery" as Page, label:"Quản lý giao vé", icon:Package },
    { id:"cash" as Page, label:"Thu tiền mặt", icon:Banknote },
    { id:"fund" as Page, label:"Nộp quỹ", icon:CreditCard },
    { id:"report" as Page, label:"Báo cáo", icon:BarChart2 },
  ];

  const goPage = (p: Page) => { setPage(p); setMenuOpen(false); };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col" style={{ fontFamily:"'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HEADER ────────────────────────────────────────────── */}
      <header className="bg-blue-900 text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button onClick={() => goPage("home")} className="flex items-center gap-3 shrink-0 hover:opacity-90 transition-opacity">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
              <Star className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="leading-tight text-left hidden sm:block">
              <div className="font-extrabold text-sm tracking-widest">VNARTS</div>
              <div className="text-blue-300 text-[10px] font-medium tracking-wide">Trung tâm Biểu diễn Nghệ thuật</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5">
            {nav.map(({ id, label, icon:Icon }) => (
              <button key={id} onClick={() => goPage(id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                  page === id ? "bg-blue-700 text-white" : "text-blue-200 hover:text-white hover:bg-blue-800"
                }`}>
                <Icon className="w-3.5 h-3.5" />{label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="hidden lg:flex items-center gap-1.5 text-blue-300 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="hidden lg:flex items-center gap-2 bg-blue-800 rounded-full px-3 py-1.5 cursor-pointer hover:bg-blue-700 transition-colors">
              <User className="w-4 h-4 text-blue-300" />
              <span className="text-sm font-semibold text-blue-100">Admin</span>
            </div>
            <button className="lg:hidden p-2 rounded-lg hover:bg-blue-800 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-blue-950 border-t border-blue-800 px-3 py-2">
            {nav.map(({ id, label, icon:Icon }) => (
              <button key={id} onClick={() => goPage(id)}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-semibold mb-0.5 transition-all ${
                  page === id ? "bg-blue-700 text-white" : "text-blue-200 hover:bg-blue-800"
                }`}>
                <Icon className="w-4 h-4" />{label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">

        {/* ════════════════════════════════════════════════════════
            HOME
        ════════════════════════════════════════════════════════ */}
        {page === "home" && (
          <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Hero */}
            <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 mb-10 bg-blue-950 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1400&h=600&fit=crop&auto=format"
                alt="Biểu diễn nghệ thuật"
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-14">
                <p className="text-blue-400 text-xs font-bold tracking-[0.25em] uppercase mb-3">Mùa Biểu Diễn 2026</p>
                <h1 className="text-white text-3xl md:text-5xl font-extrabold leading-tight mb-4 max-w-2xl">
                  Trải Nghiệm Nghệ Thuật<br />Đỉnh Cao Thế Giới
                </h1>
                <p className="text-blue-200 text-sm md:text-base max-w-xl leading-relaxed">
                  Đặt vé trực tuyến cho các chương trình biểu diễn nghệ thuật hàng đầu tại Việt Nam — ballet, opera, nhạc cổ điển và nhiều hơn nữa.
                </p>
                <button onClick={() => goPage("booking")}
                  className="mt-6 self-start bg-blue-500 hover:bg-blue-400 transition-colors text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shadow-lg">
                  <Ticket className="w-4 h-4" />Xem chương trình
                </button>
              </div>
            </div>

            {/* Search & Genre Filter */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Tìm kiếm chương trình..." value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 placeholder-slate-400" />
              </div>
              <div className="flex gap-2 flex-wrap">
                {GENRE_FILTERS.map(g => (
                  <button key={g} onClick={() => setGenre(g)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                      genre === g ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600"
                    }`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-slate-800">Chương Trình Biểu Diễn</h2>
              <span className="text-sm text-slate-400 font-medium">{filtered.length} chương trình</span>
            </div>

            {/* Show Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(s => {
                const wed = getDow(s.date) === 3;
                return (
                  <div key={s.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-slate-100">
                    <div className="relative h-44 bg-slate-200 overflow-hidden">
                      <img src={s.image} alt={s.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <span className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">{s.genre}</span>
                      {wed && (
                        <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">-30% Thứ 4</span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-800 text-[15px] mb-3 leading-snug">{s.title}</h3>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-2 text-slate-500 text-xs">
                          <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span>{fmtDate(s.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-xs">
                          <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span className="truncate">{s.venue}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-xs">
                          <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span>{s.duration}</span>
                          <span className="ml-auto flex items-center gap-1 text-amber-500 font-semibold">
                            <Star className="w-3 h-3 fill-amber-500" />{s.rating}
                          </span>
                        </div>
                      </div>
                      <button onClick={() => bookShow(s)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                        <Ticket className="w-4 h-4" />Đặt vé ngay
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            BOOKING
        ════════════════════════════════════════════════════════ */}
        {page === "booking" && show && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <button onClick={() => setPage("home")} className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 text-sm font-semibold">
              <ArrowLeft className="w-4 h-4" />Quay lại danh sách
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Left */}
              <div className="lg:col-span-2 space-y-5">

                {/* Show Info */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="relative h-52">
                    <img src={show.image} alt={show.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5">
                      <h2 className="text-white text-xl font-extrabold leading-tight">{show.title}</h2>
                      <span className="text-blue-300 text-xs font-semibold mt-1 inline-block">{show.genre}</span>
                    </div>
                  </div>
                  <div className="px-5 py-4 grid grid-cols-3 gap-4 border-b border-slate-100">
                    {[
                      { icon:Calendar, label:"Ngày diễn", value: new Date(show.date).toLocaleDateString("vi-VN") },
                      { icon:MapPin, label:"Địa điểm", value:show.venue },
                      { icon:Clock, label:"Thời lượng", value:show.duration },
                    ].map(({ icon:Icon, label, value }) => (
                      <div key={label} className="flex items-start gap-2">
                        <Icon className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs text-slate-400 mb-0.5">{label}</div>
                          <div className="text-sm font-semibold text-slate-700">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {isWed && (
                    <div className="mx-5 my-4 p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3">
                      <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                        <Star className="w-5 h-5 text-amber-600 fill-amber-400" />
                      </div>
                      <div>
                        <div className="text-amber-800 font-bold text-sm">Ưu đãi Thứ Tư — Giảm 30%!</div>
                        <div className="text-amber-600 text-xs mt-0.5">Áp dụng cho toàn bộ ghế ngồi trong buổi diễn hôm nay.</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Seat Map */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-800 mb-5">Sơ Đồ Ghế Ngồi</h3>

                  {/* Stage */}
                  <div className="w-full bg-gradient-to-b from-blue-800 to-blue-700 text-white text-center py-2.5 rounded-xl mb-7 text-xs font-bold tracking-[0.3em] shadow-md">
                    ▲ &nbsp; SÂN KHẤU &nbsp; ▲
                  </div>

                  {/* Legend */}
                  <div className="flex gap-5 mb-5">
                    {[["bg-blue-500","Còn trống"],["bg-red-500","Đã bán"],["bg-yellow-400","Đã chọn"]].map(([c,l]) => (
                      <div key={l} className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded ${c}`} />
                        <span className="text-xs text-slate-500 font-medium">{l}</span>
                      </div>
                    ))}
                  </div>

                  {/* Grid */}
                  <div className="space-y-1.5">
                    {["A","B","C","D","E","F"].map(row => {
                      const rowSeats = seats.filter(s => s.row === row);
                      return (
                        <div key={row} className="flex items-center gap-2">
                          <span className="w-6 text-center text-xs font-bold text-slate-400 shrink-0">{row}</span>
                          <div className="flex gap-1 flex-wrap">
                            {rowSeats.map(seat => {
                              const isSel = selected.includes(seat.id);
                              const cls = seat.status === "sold"
                                ? "bg-red-500 cursor-not-allowed opacity-80"
                                : isSel
                                  ? "bg-yellow-400 text-slate-800 hover:bg-yellow-300 shadow-md scale-105"
                                  : "bg-blue-500 hover:bg-blue-400 text-white cursor-pointer";
                              return (
                                <button key={seat.id} onClick={() => toggleSeat(seat.id)}
                                  disabled={seat.status === "sold"}
                                  title={`${seat.id} · ${seat.category} · ${fmt(seat.price)}`}
                                  className={`w-7 h-7 rounded text-[11px] font-bold transition-all ${cls}`}>
                                  {seat.number}
                                </button>
                              );
                            })}
                          </div>
                          <span className="text-xs text-slate-400 whitespace-nowrap font-medium ml-1">
                            {rowSeats[0]?.category}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Price table */}
                  <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          {["Hạng ghế","Hàng","Giá gốc","Giá hiện tại"].map(h => (
                            <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name:"VIP", rows:"A, B", orig:500000 },
                          { name:"Thường 1", rows:"C, D", orig:350000 },
                          { name:"Thường 2", rows:"E, F", orig:200000 },
                        ].map(({ name, rows, orig }) => (
                          <tr key={name} className="border-t border-slate-100">
                            <td className="px-4 py-3 font-semibold text-slate-800">{name}</td>
                            <td className="px-4 py-3 text-slate-500">{rows}</td>
                            <td className={`px-4 py-3 ${isWed ? "line-through text-slate-400" : "text-slate-700 font-medium"}`}>{fmt(orig)}</td>
                            <td className="px-4 py-3 font-bold text-blue-700">{fmt(isWed ? Math.round(orig * 0.7) : orig)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right — Order Summary */}
              <div>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sticky top-24">
                  <h3 className="font-bold text-slate-800 mb-4 text-base">Thông Tin Đặt Vé</h3>

                  {selected.length === 0 ? (
                    <div className="text-center py-10 text-slate-300">
                      <Ticket className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-sm font-medium">Chưa chọn ghế nào</p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 mb-4 max-h-48 overflow-y-auto pr-1">
                      {selData.map(s => (
                        <div key={s.id} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center shrink-0">
                              <span className="text-yellow-700 font-bold text-xs">{s.id}</span>
                            </div>
                            <div>
                              <div className="font-semibold text-slate-700 text-xs">{s.category}</div>
                              <div className="text-slate-400 text-xs">Hàng {s.row}</div>
                            </div>
                          </div>
                          <span className="font-bold text-slate-700 text-xs">{fmt(s.price)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-slate-100 pt-4 space-y-2 text-sm">
                    <div className="flex justify-between text-slate-500">
                      <span>Tạm tính ({selected.length} vé)</span>
                      <span className="font-semibold">{fmt(subtotal)}</span>
                    </div>
                    {isWed && (
                      <div className="flex justify-between text-amber-600 font-semibold">
                        <span>Giảm giá Thứ 4 (−30%)</span>
                        <span>−{fmt(discAmt)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-base text-slate-800 border-t border-slate-100 pt-3">
                      <span>Tổng cộng</span>
                      <span className="text-blue-700">{fmt(total)}</span>
                    </div>
                  </div>

                  {/* Payment method */}
                  <div className="mt-5">
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-3">Phương thức thanh toán</p>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {([["card","Thẻ tín dụng",CreditCard],["cash","Tiền mặt",Banknote]] as const).map(([v, label, Icon]) => (
                        <button key={v} onClick={() => setPayMethod(v)}
                          className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-xs font-bold transition-all ${
                            payMethod === v ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-500 hover:border-blue-300"
                          }`}>
                          <Icon className="w-5 h-5" />{label}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => { if (selected.length > 0) setPage("payment"); }}
                      disabled={selected.length === 0}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-md">
                      Xác nhận đặt vé →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            PAYMENT
        ════════════════════════════════════════════════════════ */}
        {page === "payment" && show && (
          <div className="max-w-5xl mx-auto px-4 py-8">
            {!paid && (
              <button onClick={() => setPage("booking")} className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 text-sm font-semibold">
                <ArrowLeft className="w-4 h-4" />Quay lại
              </button>
            )}

            {paid ? (
              /* E-Ticket */
              <div className="max-w-xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
                  <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-8 text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-white text-2xl font-extrabold">Đặt Vé Thành Công!</h2>
                    <p className="text-blue-200 text-sm mt-1">Vé điện tử đã được xác nhận và gửi đến email của bạn.</p>
                  </div>
                  <div className="p-6">
                    <div className="border-2 border-dashed border-blue-200 rounded-2xl p-5 bg-blue-50/50">
                      <div className="flex justify-between items-start mb-5">
                        <div>
                          <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Mã đặt vé</div>
                          <div className="text-2xl font-black text-blue-800" style={{ fontFamily:"'JetBrains Mono', monospace" }}>{orderId}</div>
                        </div>
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                          <Star className="w-8 h-8 text-blue-600 fill-blue-500" />
                        </div>
                      </div>
                      <div className="text-base font-extrabold text-slate-800 mb-4">{show.title}</div>
                      <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                        {[
                          ["Ngày diễn", new Date(show.date).toLocaleDateString("vi-VN")],
                          ["Địa điểm", show.venue],
                          ["Ghế ngồi", selected.join(", ")],
                          ["Số lượng", `${selected.length} vé`],
                          ["Thanh toán", payMethod === "card" ? "Thẻ tín dụng" : "Tiền mặt"],
                        ].map(([k,v]) => (
                          <div key={k}>
                            <div className="text-xs text-slate-400 mb-0.5">{k}</div>
                            <div className="font-semibold text-slate-700 text-xs">{v}</div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t-2 border-dashed border-blue-200 pt-4 flex justify-between items-center">
                        <span className="text-sm font-semibold text-slate-600">Tổng đã thanh toán</span>
                        <span className="text-2xl font-black text-blue-700">{fmt(total)}</span>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-5">
                      <button className="flex-1 flex items-center justify-center gap-2 border-2 border-blue-200 text-blue-700 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
                        <Download className="w-4 h-4" />Tải PDF
                      </button>
                      <button onClick={() => { setPage("home"); setPaid(false); setSelected([]); }}
                        className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">
                        Về trang chủ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {/* Order summary */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-800 mb-5 text-lg">Tóm Tắt Đơn Hàng</h3>
                  <div className="space-y-3 text-sm">
                    {[
                      ["Mã đơn hàng", orderId],
                      ["Chương trình", show.title],
                      ["Ngày diễn", new Date(show.date).toLocaleDateString("vi-VN")],
                      ["Địa điểm", show.venue],
                      ["Ghế đã chọn", selected.join(", ")],
                    ].map(([k,v]) => (
                      <div key={k} className="flex justify-between gap-3">
                        <span className="text-slate-500 shrink-0">{k}</span>
                        <span className="font-semibold text-slate-800 text-right">{v}</span>
                      </div>
                    ))}
                    <div className="border-t border-slate-100 pt-3 flex justify-between">
                      <span className="text-slate-500">Tạm tính</span>
                      <span className="font-semibold">{fmt(subtotal)}</span>
                    </div>
                    {isWed && (
                      <div className="flex justify-between text-amber-600 font-semibold">
                        <span>Giảm 30%</span>
                        <span>−{fmt(discAmt)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-black text-blue-700 border-t border-slate-100 pt-3">
                      <span>Tổng tiền</span>
                      <span>{fmt(total)}</span>
                    </div>
                  </div>
                </div>

                {/* Payment form */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-800 mb-5 text-lg">
                    {payMethod === "card" ? "Thông Tin Thẻ Tín Dụng" : "Thanh Toán Tiền Mặt"}
                  </h3>
                  {payMethod === "card" ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Số thẻ</label>
                        <input type="text" value={card.number}
                          onChange={e => {
                            const raw = e.target.value.replace(/\D/g,"").slice(0,16);
                            setCard(p => ({ ...p, number: raw.replace(/(.{4})/g,"$1 ").trim() }));
                          }}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          style={{ fontFamily:"'JetBrains Mono', monospace" }} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Tên chủ thẻ</label>
                        <input type="text" value={card.name}
                          onChange={e => setCard(p => ({ ...p, name: e.target.value.toUpperCase() }))}
                          placeholder="NGUYEN VAN AN"
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm uppercase tracking-wide" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Ngày hết hạn</label>
                          <input type="text" value={card.expiry}
                            onChange={e => {
                              let v = e.target.value.replace(/\D/g,"").slice(0,4);
                              if (v.length > 2) v = v.slice(0,2)+"/"+v.slice(2);
                              setCard(p => ({ ...p, expiry: v }));
                            }}
                            placeholder="MM/YY"
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            style={{ fontFamily:"'JetBrains Mono', monospace" }} />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">CVV</label>
                          <input type="password" value={card.cvv}
                            onChange={e => setCard(p => ({ ...p, cvv: e.target.value.slice(0,3) }))}
                            placeholder="•••"
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                        </div>
                      </div>
                      <button onClick={() => setPaid(true)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-md mt-1">
                        <CreditCard className="w-5 h-5" />Thanh toán {fmt(total)}
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Banknote className="w-10 h-10 text-blue-500" />
                      </div>
                      <p className="text-slate-500 text-sm mb-2">Vui lòng chuẩn bị số tiền</p>
                      <p className="text-3xl font-black text-blue-700 mb-5">{fmt(total)}</p>
                      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                        Nhân viên sẽ liên hệ để thu tiền mặt và giao vé tận nơi trong vòng 24 giờ.
                      </p>
                      <button onClick={() => setPaid(true)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-colors">
                        Xác nhận đặt vé
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            DELIVERY MANAGEMENT
        ════════════════════════════════════════════════════════ */}
        {page === "delivery" && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800">Quản Lý Giao Vé Offline</h2>
                <p className="text-slate-500 text-sm mt-0.5">Xác nhận giao vé tận nơi cho khách hàng thanh toán tiền mặt</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  {orders.filter(o => o.status === "pending").length} chờ giao
                </span>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  {orders.filter(o => o.status === "delivered").length} đã giao
                </span>
                <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  {orders.filter(o => o.status === "refused").length} từ chối
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      {["Mã đơn","Khách hàng","Địa chỉ giao vé","Số vé","Số tiền","Trạng thái","Thao tác"].map(h => (
                        <th key={h} className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map(o => (
                      <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-4">
                          <span className="font-black text-sm text-blue-700" style={{ fontFamily:"'JetBrains Mono', monospace" }}>{o.id}</span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                              <User className="w-4 h-4 text-blue-600" />
                            </div>
                            <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{o.customer}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 max-w-48">
                          <div className="flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                            <span className="text-xs text-slate-600 leading-relaxed">{o.address}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">{o.tickets} vé</span>
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="text-sm font-bold text-slate-700">{fmt(o.amount)}</span>
                        </td>
                        <td className="px-5 py-4 text-center">
                          {o.status === "pending" && <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">Chờ giao</span>}
                          {o.status === "delivered" && <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">Đã giao</span>}
                          {o.status === "refused" && <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full">Từ chối</span>}
                        </td>
                        <td className="px-5 py-4">
                          {o.status === "pending" ? (
                            <div className="flex gap-2">
                              <button onClick={() => doDelivery(o.id, "delivered")}
                                className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                                <CheckCircle className="w-3.5 h-3.5" />Đã giao
                              </button>
                              <button onClick={() => doDelivery(o.id, "refused")}
                                className="flex items-center gap-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                                <AlertCircle className="w-3.5 h-3.5" />Từ chối
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-300">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            CASH COLLECTION
        ════════════════════════════════════════════════════════ */}
        {page === "cash" && (
          <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800">Thu Tiền Mặt</h2>
              <p className="text-slate-500 text-sm mt-0.5">Xác nhận thu tiền mặt từ khách hàng đặt vé offline</p>
            </div>
            <div className="space-y-4">
              {CASH_ORDERS.map(o => {
                const done = cashDone.has(o.id);
                const received = Number(cashIn[o.id] || 0);
                const change = received - o.amount;
                const ok = received >= o.amount;
                return (
                  <div key={o.id} className={`bg-white rounded-2xl shadow-sm border transition-all ${done ? "border-green-200 bg-green-50" : "border-slate-100"} p-6`}>
                    <div className="flex flex-col md:flex-row md:items-center gap-5">
                      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <div className="text-xs text-slate-400 mb-0.5 uppercase tracking-wide">Mã đơn</div>
                          <div className="font-black text-blue-700 text-sm" style={{ fontFamily:"'JetBrains Mono', monospace" }}>{o.id}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-400 mb-0.5 uppercase tracking-wide">Khách hàng</div>
                          <div className="font-bold text-slate-800 text-sm">{o.customer}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-400 mb-0.5 uppercase tracking-wide">Số tiền cần thu</div>
                          <div className="font-black text-lg text-blue-700">{fmt(o.amount)}</div>
                        </div>
                      </div>
                      {!done ? (
                        <div className="flex items-end gap-3 shrink-0">
                          <div>
                            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Số tiền nhận (VNĐ)</label>
                            <input type="number" value={cashIn[o.id] || ""}
                              onChange={e => setCashIn(p => ({ ...p, [o.id]: e.target.value }))}
                              placeholder="0"
                              className="w-36 px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                            {ok && cashIn[o.id] && (
                              <div className="text-xs text-green-600 mt-1 font-semibold">
                                Tiền thừa: {fmt(change)}
                              </div>
                            )}
                          </div>
                          <button onClick={() => { if (ok) setCashDone(p => new Set([...p, o.id])); }}
                            disabled={!ok || !cashIn[o.id]}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-xl font-bold text-sm transition-colors">
                            <Banknote className="w-4 h-4" />Xác nhận
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-green-700 font-bold shrink-0">
                          <CheckCircle className="w-5 h-5" />Đã thu tiền
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            FUND DEPOSIT
        ════════════════════════════════════════════════════════ */}
        {page === "fund" && (
          <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800">Nộp Tiền Vào Quỹ</h2>
              <p className="text-slate-500 text-sm mt-0.5">Tổng hợp tiền mặt đã thu và nộp vào quỹ trung tâm</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-5">
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Danh Sách Các Khoản Tiền Đã Thu</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      {["Mã đơn","Chương trình","Ngày thu","Số tiền","Trạng thái"].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {FUND_ITEMS.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3.5 font-black text-sm text-blue-700" style={{ fontFamily:"'JetBrains Mono', monospace" }}>{item.id}</td>
                        <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{item.show}</td>
                        <td className="px-5 py-3.5 text-sm text-slate-500">{item.date}</td>
                        <td className="px-5 py-3.5 text-sm font-bold text-slate-800">{fmt(item.amount)}</td>
                        <td className="px-5 py-3.5">
                          <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">Đã thu</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-4 bg-blue-50 border-t border-blue-100 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-700">Tổng số tiền cần nộp quỹ</span>
                <span className="text-xl font-black text-blue-700">{fmt(FUND_ITEMS.reduce((a,i) => a+i.amount, 0))}</span>
              </div>
            </div>

            {!fundDone ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Banknote className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-extrabold text-slate-800 text-lg mb-2">Sẵn sàng nộp quỹ</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed max-w-sm mx-auto">
                  Tổng số tiền <strong className="text-blue-700">{fmt(FUND_ITEMS.reduce((a,i) => a+i.amount, 0))}</strong> sẽ được nộp vào quỹ trung tâm và ghi nhận vào sổ kế toán.
                </p>
                <div className="flex gap-3 justify-center">
                  <button className="px-6 py-2.5 border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:border-slate-300 transition-colors text-sm">
                    Hủy
                  </button>
                  <button onClick={() => setFundDone(true)}
                    className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors text-sm shadow-md">
                    Nộp quỹ
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                <CheckCircle className="w-14 h-14 text-green-600 mx-auto mb-3" />
                <h3 className="font-extrabold text-green-800 text-xl">Nộp Quỹ Thành Công!</h3>
                <p className="text-green-600 text-sm mt-2">
                  Đã xác nhận nộp <strong>{fmt(FUND_ITEMS.reduce((a,i) => a+i.amount, 0))}</strong> vào quỹ trung tâm lúc {new Date().toLocaleTimeString("vi-VN")}.
                </p>
                <button onClick={() => setFundDone(false)}
                  className="mt-5 px-6 py-2 border border-green-300 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-100 transition-colors">
                  Xác nhận mới
                </button>
              </div>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════════════════════
            REPORT
        ════════════════════════════════════════════════════════ */}
        {page === "report" && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800">Báo Cáo & Thống Kê</h2>
                <p className="text-slate-500 text-sm mt-0.5">Tổng quan doanh thu và hoạt động kinh doanh — Quý II / 2026</p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white rounded-xl text-sm font-bold text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
                  <FileText className="w-4 h-4" />Xuất Excel
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-md">
                  <Download className="w-4 h-4" />Xuất PDF
                </button>
              </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label:"Tổng vé bán", value:"496 vé", icon:Ticket, color:"bg-blue-600", trend:"+12%", up:true },
                { label:"Tổng doanh thu", value:"248M VNĐ", icon:BarChart2, color:"bg-emerald-600", trend:"+18%", up:true },
                { label:"Chương trình", value:"6 show", icon:Star, color:"bg-violet-600", trend:"0%", up:false },
                { label:"Tỷ lệ lấp đầy", value:"68.9%", icon:Users, color:"bg-amber-500", trend:"+5%", up:true },
              ].map(({ label, value, icon:Icon, color, trend, up }) => (
                <div key={label} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${up ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                      {up ? <ChevronUp className="w-3 h-3" /> : null}{trend}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-800 leading-tight">{value}</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <h3 className="font-bold text-slate-800 mb-5">Doanh Thu Theo Chương Trình</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={REVENUE_DATA} margin={{ top:0, right:0, left:10, bottom:0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="show" tick={{ fontSize:10, fill:"#94a3b8" }} />
                    <YAxis tick={{ fontSize:10, fill:"#94a3b8" }} tickFormatter={v => `${(v/1000000).toFixed(0)}M`} />
                    <Tooltip formatter={(v: number) => [fmt(v), "Doanh thu"]} />
                    <Bar dataKey="revenue" fill="#2563eb" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <h3 className="font-bold text-slate-800 mb-5">Doanh Thu Theo Tháng</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={MONTHLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize:10, fill:"#94a3b8" }} />
                    <YAxis tick={{ fontSize:10, fill:"#94a3b8" }} tickFormatter={v => `${(v/1000000).toFixed(0)}M`} />
                    <Tooltip formatter={(v: number) => [fmt(v), "Doanh thu"]} />
                    <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2.5}
                      dot={{ r:4, fill:"#2563eb", strokeWidth:0 }} activeDot={{ r:6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tickets chart + detail table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <h3 className="font-bold text-slate-800 mb-5">Số Vé Bán Theo Show</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={REVENUE_DATA} layout="vertical">
                    <XAxis type="number" tick={{ fontSize:9, fill:"#94a3b8" }} />
                    <YAxis dataKey="show" type="category" tick={{ fontSize:9, fill:"#94a3b8" }} width={72} />
                    <Tooltip formatter={(v: number) => [`${v} vé`, "Số vé bán"]} />
                    <Bar dataKey="tickets" fill="#3b82f6" radius={[0,6,6,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-800">Bảng Chi Tiết Doanh Thu</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        {["Chương trình","Vé bán","Doanh thu","TB/vé"].map(h => (
                          <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {REVENUE_DATA.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3.5 text-sm font-semibold text-slate-700">{r.show}</td>
                          <td className="px-5 py-3.5">
                            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">{r.tickets}</span>
                          </td>
                          <td className="px-5 py-3.5 text-sm font-bold text-slate-800">{fmt(r.revenue)}</td>
                          <td className="px-5 py-3.5 text-sm text-slate-500">{fmt(Math.round(r.revenue/r.tickets))}</td>
                        </tr>
                      ))}
                      <tr className="bg-blue-50 border-t-2 border-blue-200">
                        <td className="px-5 py-3.5 text-sm font-extrabold text-slate-800">Tổng cộng</td>
                        <td className="px-5 py-3.5">
                          <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                            {REVENUE_DATA.reduce((a,r) => a+r.tickets, 0)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-sm font-extrabold text-blue-700">
                          {fmt(REVENUE_DATA.reduce((a,r) => a+r.revenue, 0))}
                        </td>
                        <td className="px-5 py-3.5 text-sm text-slate-400">—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="bg-blue-950 text-blue-400 py-6 mt-8 border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2.5">
            <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
            <span className="font-extrabold text-white tracking-wide">VNARTS</span>
            <span className="text-blue-500">—</span>
            <span>Hệ Thống Đặt Vé Biểu Diễn Nghệ Thuật</span>
          </div>
          <div className="flex gap-5 text-xs">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-3.5 h-3.5" />1900 1234
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-3.5 h-3.5" />support@vnarts.vn
            </span>
          </div>
          <span className="text-blue-600 text-xs">© 2026 VNARTS. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
