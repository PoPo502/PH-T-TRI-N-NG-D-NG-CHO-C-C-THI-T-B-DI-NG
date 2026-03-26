import { useState } from "react";
import { useNavigate } from "react-router";
import imgRectangle57 from "figma:asset/aa8638306ddb4976b1da4b028c9311b81974c4d1.png";
import imgRectangle60 from "figma:asset/97fe92adb5e6dca3f708d067f837b3a54e3461eb.png";
import imgRectangle62 from "figma:asset/d9f897a7951c9e476cd81c1e3aef3876d81eb904.png";
import imgRectangle64 from "figma:asset/15017a215e82c1b042d4abc4ac09ed3cd5f20f9c.png";
import imgRectangle65 from "figma:asset/15be26ee87ba4b7c0ddba4b810209b7ea11aa4d5.png";
import imgImage19 from "figma:asset/a1e6e8b62803d45dc78e344c5bc3406952f85cf3.png";
import { BottomNav } from "../components/BottomNav";
import { AndroidStatusBar } from "../components/AndroidStatusBar";

const R = "'Roboto', sans-serif";
const primary = "#FF383C";

const ingredients = [
  {
    id: "thit-lon",
    name: "Thịt lợn",
    unit: "Đơn vị : 1 lạng",
    price: "15.000 đ",
    img: imgRectangle57,
  },
  {
    id: "thit-bo",
    name: "Thịt bò",
    unit: "Đơn vị : 1 lạng",
    price: "20.000 đ",
    img: imgRectangle60,
  },
  {
    id: "ca-hoi",
    name: "Cá hồi",
    unit: "Đơn vị : 1 lạng",
    price: "35.000 đ",
    img: imgRectangle62,
  },
  {
    id: "trung",
    name: "Trứng",
    unit: "Đơn vị : 10 quả",
    price: "12.000 đ",
    img: imgRectangle64,
  },
  {
    id: "thit-de",
    name: "Thịt dê",
    unit: "Đơn vị : 1 lạng",
    price: "45.000 đ",
    img: imgRectangle65,
  },
];

export default function ShoppingPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const filtered = ingredients.filter(
    (i) =>
      !searchQuery ||
      i.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCartCount((c) => c + 1);
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#FFFBFE", fontFamily: R }}>
      {/* MD3 Top App Bar (colored) */}
      <div style={{ backgroundColor: primary, borderRadius: "0 0 28px 28px" }}>
        <AndroidStatusBar dark />

        {/* Title row */}
        <div style={{ height: 56, display: "flex", alignItems: "center", paddingLeft: 8, paddingRight: 8 }}>
          <button
            onClick={() => navigate(-1)}
            style={{ width: 48, height: 48, borderRadius: 24, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="white"/>
            </svg>
          </button>
          <span style={{ fontFamily: R, fontSize: 22, fontWeight: 400, color: "white", flex: 1 }}>
            Mua sắm 🛒
          </span>
          <button
            onClick={() => navigate("/cart")}
            style={{ width: 48, height: 48, borderRadius: 24, background: "none", border: "none", cursor: "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="24" height="22" fill="none" viewBox="0 0 21.752 19.4997">
              <path d="M10.8809 0.5C10.9699 0.5 11.0585 0.518863 11.1396 0.555664C11.2207 0.592464 11.2929 0.646868 11.3516 0.713867V0.712891L16.2627 6.3291L16.4121 6.5H19.8779C20.0737 6.50015 20.2671 6.54212 20.4453 6.62305C20.6236 6.70403 20.7832 6.82236 20.9121 6.96973C21.0409 7.117 21.1368 7.29026 21.1934 7.47754C21.2499 7.66492 21.2661 7.86263 21.2402 8.05664L21.165 8.62207H21.166L19.9453 17.8047C19.9004 18.1355 19.7368 18.4395 19.4854 18.6592C19.234 18.8786 18.9117 18.9998 18.5781 19H3.17871C2.84514 18.9997 2.5228 18.8785 2.27148 18.6592C2.05142 18.467 1.89899 18.2104 1.83398 17.9277L1.81152 17.8057L0.511719 8.05664C0.485784 7.8623 0.501875 7.66424 0.558594 7.47656C0.615354 7.28889 0.711557 7.1152 0.84082 6.96777C0.970106 6.82035 1.12993 6.70286 1.30859 6.62207C1.44281 6.5614 1.58558 6.52214 1.73145 6.50684L1.87793 6.5H5.34473L5.49316 6.3291L10.4111 0.713867C10.4698 0.646841 10.5419 0.592465 10.623 0.555664C10.704 0.518945 10.792 0.500051 10.8809 0.5Z" fill="white"/>
            </svg>
            {cartCount > 0 && (
              <div style={{ position: "absolute", top: 6, right: 6, width: 18, height: 18, borderRadius: 9, backgroundColor: "#FFCC00", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: R, fontSize: 10, fontWeight: 700, color: "#1C1B1F" }}>{cartCount}</span>
              </div>
            )}
          </button>
        </div>

        {/* MD3 Search field */}
        <div style={{ padding: "0 16px 20px" }}>
          <div style={{ height: 56, backgroundColor: "#FFF3E0", borderRadius: 28, display: "flex", alignItems: "center", paddingLeft: 16, paddingRight: 16, gap: 12 }}>
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M21 21L16.514 16.506M19 10.5a8.5 8.5 0 11-17 0 8.5 8.5 0 0117 0z" stroke="#49454F" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              style={{ flex: 1, background: "none", border: "none", outline: "none", fontFamily: R, fontSize: 16, color: "#1C1B1F" }}
              placeholder="Gõ vào các nguyên liệu"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", cursor: "pointer" }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" stroke="#49454F" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Map API button */}
        <button
          onClick={() => navigate("/nearby-stores")}
          style={{
            margin: "0 16px 20px", width: "calc(100% - 32px)",
            height: 40, borderRadius: 20,
            backgroundColor: "rgba(255,255,255,0.2)",
            border: "1px solid rgba(255,255,255,0.4)",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          <span style={{ fontSize: 16 }}>📍</span>
          <span style={{ fontFamily: R, fontSize: 13, fontWeight: 500, color: "white", letterSpacing: 0.1 }}>
            Tìm cửa hàng gần nhất (API Bản đồ)
          </span>
        </button>
      </div>

      {/* Ingredient list */}
      <div className="flex-1 overflow-y-auto" style={{ padding: "12px 12px 12px", display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{ display: "flex", borderRadius: 16, overflow: "hidden", backgroundColor: "#E4D8C8" }}
          >
            {/* Left image */}
            <div style={{ width: "55%", height: 194, flexShrink: 0 }}>
              <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>

            {/* Right info */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {/* Name + cart */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "12px 12px 8px" }}>
                <div>
                  <p style={{ fontFamily: R, fontSize: 18, fontWeight: 400, color: "#1C1B1F", margin: 0 }}>{item.name}</p>
                  <p style={{ fontFamily: R, fontSize: 14, fontWeight: 400, color: "#49454F", margin: "4px 0 0" }}>{item.unit}</p>
                </div>
                <button onClick={(e) => addToCart(item.id, e)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                  <svg width="22" height="22" fill="none" viewBox="0 0 21.752 19.4997">
                    <path d="M10.8809 0.5C10.9699 0.5 11.0585 0.518863 11.1396 0.555664C11.2207 0.592464 11.2929 0.646868 11.3516 0.713867V0.712891L16.2627 6.3291L16.4121 6.5H19.8779C20.0737 6.50015 20.2671 6.54212 20.4453 6.62305C20.6236 6.70403 20.7832 6.82236 20.9121 6.96973C21.0409 7.117 21.1368 7.29026 21.1934 7.47754C21.2499 7.66492 21.2661 7.86263 21.2402 8.05664L21.165 8.62207H21.166L19.9453 17.8047C19.9004 18.1355 19.7368 18.4395 19.4854 18.6592C19.234 18.8786 18.9117 18.9998 18.5781 19H3.17871C2.84514 18.9997 2.5228 18.8785 2.27148 18.6592C2.05142 18.467 1.89899 18.2104 1.83398 17.9277L1.81152 17.8057L0.511719 8.05664C0.485784 7.8623 0.501875 7.66424 0.558594 7.47656C0.615354 7.28889 0.711557 7.1152 0.84082 6.96777C0.970106 6.82035 1.12993 6.70286 1.30859 6.62207C1.44281 6.5614 1.58558 6.52214 1.73145 6.50684L1.87793 6.5H5.34473L5.49316 6.3291L10.4111 0.713867C10.4698 0.646841 10.5419 0.592465 10.623 0.555664C10.704 0.518945 10.792 0.500051 10.8809 0.5Z" fill="#1C1B1F"/>
                  </svg>
                </button>
              </div>

              {/* Price button */}
              <div style={{ marginTop: "auto" }}>
                <button
                  onClick={(e) => addToCart(item.id, e)}
                  style={{ width: "100%", padding: "10px 0", backgroundColor: "#FF7043", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <span style={{ fontFamily: R, fontSize: 18, fontWeight: 500, color: "white" }}>{item.price}</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 160 }}>
            <p style={{ fontFamily: R, color: "#49454F" }}>Không tìm thấy nguyên liệu</p>
          </div>
        )}
      </div>

      <BottomNav activeTab="shopping" />
    </div>
  );
}