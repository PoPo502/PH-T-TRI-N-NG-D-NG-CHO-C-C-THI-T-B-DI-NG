import { useNavigate } from "react-router";
import imgVeggies from "figma:asset/a00e8aa124a8dcd5cc3a0b4d480dba0d14b107bd.png";
import imgDessert from "figma:asset/ef264abb46e9d6ce29e6a20e317c42787e444bc0.png";
import imgFamilyFood from "figma:asset/4a5965b26e8db3fb7f3b309c45d614de85b84564.png";
import imgBanh from "figma:asset/a4395a1741e4342eed623080910e17353aff22cd.png";
import imgChefAvatar from "figma:asset/7d8eb2c46375273864d8de95481c5c466d115744.png";
import { BottomNav } from "../components/BottomNav";
import { AndroidStatusBar } from "../components/AndroidStatusBar";

const MD3 = {
  primary: "#F58700",
  secondary: "#2AD2C1",
  surface: "#FFFBFE",
  onSurface: "#1C1B1F",
  onSurfaceVariant: "#49454F",
  surfaceVariant: "#F3EDE4",
  outline: "#CAC4D0",
};

const chefHatPath =
  "M17 21C17.2652 21 17.5196 20.8946 17.7071 20.7071C17.8946 20.5196 18 20.2652 18 20V14.65C18 14.193 18.316 13.806 18.727 13.609C19.578 13.2031 20.2582 12.5095 20.6476 11.6509C21.0371 10.7922 21.1106 9.8236 20.8554 8.91596C20.6002 8.00832 20.0326 7.22 19.2527 6.69015C18.4728 6.16029 17.5308 5.92294 16.593 6.02C16.2068 5.12221 15.5659 4.3573 14.7496 3.81984C13.9333 3.28238 12.9773 2.99594 12 2.99594C11.0227 2.99594 10.0667 3.28238 9.25043 3.81984C8.43413 4.3573 7.79324 5.12221 7.407 6.02C6.46958 5.92362 5.52824 6.1613 4.74893 6.69114C3.96963 7.22097 3.40241 8.00894 3.14729 8.9161C2.89216 9.82327 2.96551 10.7914 3.3544 11.6498C3.7433 12.5081 4.42276 13.2016 5.273 13.608C5.684 13.806 6 14.193 6 14.649V20C6 20.2652 6.10536 20.5196 6.29289 20.7071C6.48043 20.8946 6.73478 21 7 21H17Z";

const categories = [
  { id: "healthy", label: "Lành mạnh", img: imgVeggies, filter: "lành mạnh", emoji: "🥗" },
  { id: "dessert", label: "Tráng miệng", img: imgDessert, filter: "tráng miệng", emoji: "🍰" },
  { id: "family", label: "Gia đình", img: imgFamilyFood, filter: "gia đình", emoji: "🍲" },
  { id: "cake", label: "Bánh", img: imgBanh, filter: "bánh", emoji: "🎂" },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: MD3.surface, fontFamily: "'Roboto', sans-serif" }}>

      {/* ── MD3 Large Top App Bar (teal) ── */}
      <div style={{ backgroundColor: MD3.secondary, borderRadius: "0 0 28px 28px" }} className="flex-shrink-0">
        <AndroidStatusBar dark />

        {/* Top row */}
        <div className="flex items-center justify-between px-4 pb-2" style={{ height: 56 }}>
          <div className="flex items-center gap-3">
            {/* App icon */}
            <div
              className="flex items-center justify-center"
              style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                <path d={chefHatPath} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M6 17H18" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 20, fontWeight: 500, color: "white", letterSpacing: 0.15 }}>
              CookApp
            </span>
          </div>

          {/* Right: bell + avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* 🔔 Bell icon — điều hướng đến Thông báo */}
            <button
              onClick={() => navigate("/notifications")}
              style={{
                width: 40, height: 40, borderRadius: 20,
                backgroundColor: "rgba(255,255,255,0.2)",
                border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative",
              }}
            >
              <svg width="20" height="22" fill="none" viewBox="0 0 16 20">
                <path
                  d="M0 17V15H2V8C2 6.61667 2.41667 5.39167 3.25 4.325C4.08333 3.24167 5.16667 2.53333 6.5 2.2V1.5C6.5 1.08333 6.64167 0.733333 6.925 0.45C7.225 0.15 7.58333 0 8 0C8.41667 0 8.76667 0.15 9.05 0.45C9.35 0.733333 9.5 1.08333 9.5 1.5V2.2C10.8333 2.53333 11.9167 3.24167 12.75 4.325C13.5833 5.39167 14 6.61667 14 8V15H16V17H0ZM8 20C7.45 20 6.975 19.8083 6.575 19.425C6.19167 19.025 6 18.55 6 18H10C10 18.55 9.8 19.025 9.4 19.425C9.01667 19.8083 8.55 20 8 20ZM4 15H12V8C12 6.9 11.6083 5.95833 10.825 5.175C10.0417 4.39167 9.1 4 8 4C6.9 4 5.95833 4.39167 5.175 5.175C4.39167 5.95833 4 6.9 4 8V15Z"
                  fill="white"
                />
              </svg>
              {/* Unread dot badge */}
              <div style={{
                position: "absolute", top: 7, right: 7,
                width: 8, height: 8, borderRadius: 4,
                backgroundColor: "#FF383C",
                border: "1.5px solid #2AD2C1",
              }} />
            </button>

            {/* Avatar */}
            <button
              onClick={() => navigate("/profile")}
              style={{ width: 40, height: 40, borderRadius: 20, overflow: "hidden", border: "2px solid rgba(255,255,255,0.6)", cursor: "pointer" }}
            >
              <img src={imgChefAvatar} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
          </div>
        </div>

        {/* Headline large */}
        <div className="px-5 pb-2">
          <h1 style={{ fontFamily: "'Roboto', sans-serif", fontSize: 28, fontWeight: 400, color: "white", letterSpacing: 0 }}>
            Hôm nay nấu gì? 👨‍🍳
          </h1>
          <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 14, fontWeight: 400, color: "rgba(255,255,255,0.8)", letterSpacing: 0.25, marginTop: 2 }}>
            Khám phá hơn 1000+ công thức ngon
          </p>
        </div>

        {/* MD3 Search bar */}
        <div className="px-4 pb-5 pt-2">
          <button
            onClick={() => navigate("/search")}
            className="w-full flex items-center gap-3 cursor-pointer text-left"
            style={{
              height: 56,
              backgroundColor: "#E8F5E9",
              borderRadius: 28,
              paddingLeft: 16,
              paddingRight: 16,
              border: "none",
              boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
            }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M21 21L16.514 16.506M19 10.5a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0z" stroke="#49454F" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 16, fontWeight: 400, color: "#49454F", flex: 1, letterSpacing: 0.5 }}>
              Tìm món ăn, nguyên liệu...
            </span>
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="#49454F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-4">

        {/* Section header */}
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 14, fontWeight: 500, color: MD3.onSurfaceVariant, letterSpacing: 0.1 }}>
            DANH MỤC
          </span>
          <button onClick={() => navigate("/search")} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 14, fontWeight: 500, color: MD3.primary, letterSpacing: 0.1 }}>
              Xem tất cả
            </span>
          </button>
        </div>

        {/* MD3 Category cards grid */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/search?category=${encodeURIComponent(cat.filter)}`)}
              className="relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: "1 / 1", borderRadius: 16, border: "none", padding: 0 }}
            >
              <img src={cat.img} alt={cat.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: 12, left: 12, right: 12 }}>
                <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 14, fontWeight: 500, color: "white", letterSpacing: 0.1 }}>
                  {cat.emoji} {cat.label}
                </span>
              </div>
              <div style={{ position: "absolute", inset: 0, borderRadius: 16, border: "1px solid rgba(255,255,255,0.2)" }} />
            </button>
          ))}
        </div>

        {/* Quick actions */}
        <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 14, fontWeight: 500, color: MD3.onSurfaceVariant, letterSpacing: 0.1, marginBottom: 10 }}>
          TRUY CẬP NHANH
        </p>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "Mua sắm", icon: "🛒", path: "/shopping", color: "#FF383C" },
            { label: "Yêu thích", icon: "❤️", path: "/favorites", color: "#E91E63" },
            { label: "Cộng đồng", icon: "👥", path: "/community", color: "#2AD2C1" },
            { label: "Thông báo", icon: "🔔", path: "/notifications", color: "#F58700" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 cursor-pointer"
              style={{
                height: 76,
                borderRadius: 16,
                backgroundColor: item.color + "15",
                border: `1px solid ${item.color}30`,
                padding: "10px 4px",
              }}
            >
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: 11, fontWeight: 500, color: item.color, letterSpacing: 0.2, textAlign: "center" }}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* MD3 NavigationBar */}
      <BottomNav activeTab="recipes" />
    </div>
  );
}
