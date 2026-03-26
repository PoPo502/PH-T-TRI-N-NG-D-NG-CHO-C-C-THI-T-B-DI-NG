import { useState } from "react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const backArrow =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

type Store = {
  id: string;
  name: string;
  type: string;
  distance: string;
  address: string;
  open: boolean;
  rating: number;
  top: string;
  left: string;
};

const mockStores: Store[] = [
  {
    id: "1",
    name: "Siêu thị Go! Hà Nội",
    type: "Siêu thị",
    distance: "0.4 km",
    address: "Số 5 Lê Duẩn, Hai Bà Trưng, Hà Nội",
    open: true,
    rating: 4.5,
    top: "30%",
    left: "42%",
  },
  {
    id: "2",
    name: "Co.opmart Lý Thường Kiệt",
    type: "Siêu thị",
    distance: "0.8 km",
    address: "62 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    open: true,
    rating: 4.3,
    top: "46%",
    left: "60%",
  },
  {
    id: "3",
    name: "Chợ Hôm - Đức Viên",
    type: "Chợ truyền thống",
    distance: "1.1 km",
    address: "Phố Huế, Hai Bà Trưng, Hà Nội",
    open: true,
    rating: 4.1,
    top: "55%",
    left: "28%",
  },
  {
    id: "4",
    name: "WinMart+ Trần Hưng Đạo",
    type: "Cửa hàng tiện lợi",
    distance: "1.4 km",
    address: "83 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
    open: false,
    rating: 3.9,
    top: "22%",
    left: "68%",
  },
  {
    id: "5",
    name: "Bách Hóa Xanh Bạch Mai",
    type: "Cửa hàng tiện lợi",
    distance: "1.7 km",
    address: "128 Bạch Mai, Hai Bà Trưng, Hà Nội",
    open: true,
    rating: 4.2,
    top: "68%",
    left: "52%",
  },
];

const typeColors: Record<string, string> = {
  "Siêu thị": "#0040FF",
  "Chợ truyền thống": "#FF7043",
  "Cửa hàng tiện lợi": "#14AE5C",
};

const typeIcons: Record<string, string> = {
  "Siêu thị": "🏬",
  "Chợ truyền thống": "🛒",
  "Cửa hàng tiện lợi": "🏪",
};

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="text-yellow-400 text-[12px]">
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

export default function NearbyStoresPage() {
  const navigate = useNavigate();
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [filter, setFilter] = useState<string>("Tất cả");
  const [locating, setLocating] = useState(false);
  const [located, setLocated] = useState(false);

  const filters = ["Tất cả", "Siêu thị", "Chợ truyền thống", "Cửa hàng tiện lợi"];

  const filtered =
    filter === "Tất cả" ? mockStores : mockStores.filter((s) => s.type === filter);

  const handleLocate = () => {
    setLocating(true);
    setTimeout(() => {
      setLocating(false);
      setLocated(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* ── Header ── */}
      <div
        className="flex-shrink-0 px-5 pt-10 pb-3"
        style={{ backgroundColor: "#FF383C" }}
      >
        <div className="flex items-center gap-3 mb-3">
          <button
            className="bg-white/20 rounded-full w-9 h-9 flex items-center justify-center cursor-pointer flex-shrink-0"
            onClick={() => navigate(-1)}
          >
            <svg width="16" height="14" fill="none" viewBox="0 0 18.75 15.75">
              <path d={backArrow} fill="white" />
            </svg>
          </button>
          <div>
            <h1
              className="font-['Inter',sans-serif] text-white text-[20px]"
              style={{ fontWeight: 700 }}
            >
              Cửa hàng gần nhất
            </h1>
            <p
              className="font-['Inter',sans-serif] text-white/80 text-[12px]"
              style={{ fontWeight: 400 }}
            >
              API Bản đồ · Vị trí của bạn
            </p>
          </div>
        </div>

        {/* Locate me button */}
        <button
          className="w-full bg-white rounded-[12px] flex items-center gap-3 px-4 py-2.5 cursor-pointer"
          onClick={handleLocate}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
              fill="#FF383C"
            />
          </svg>
          <span
            className="flex-1 text-left font-['Inter',sans-serif] text-[14px]"
            style={{ fontWeight: 500, color: located ? "#14AE5C" : "#8E8E93" }}
          >
            {locating
              ? "Đang xác định vị trí..."
              : located
              ? "✓ Hà Nội, Việt Nam (đã xác định)"
              : "Nhấn để xác định vị trí hiện tại"}
          </span>
          {locating && (
            <div className="w-4 h-4 border-2 border-[#FF383C] border-t-transparent rounded-full animate-spin" />
          )}
        </button>
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex-shrink-0 flex gap-2 px-4 py-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="flex-shrink-0 rounded-full px-3 py-1 cursor-pointer transition-all"
            style={{
              backgroundColor: filter === f ? "#FF383C" : "#F5F5F5",
              color: filter === f ? "white" : "#1A1A1A",
            }}
          >
            <span
              className="font-['Inter',sans-serif] text-[12px]"
              style={{ fontWeight: 600 }}
            >
              {f}
            </span>
          </button>
        ))}
      </div>

      {/* ── Map ── */}
      <div className="flex-shrink-0 mx-4 rounded-[16px] overflow-hidden relative" style={{ height: 220 }}>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1768364635815-01516ab502f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYW5vaSUyMFZpZXRuYW0lMjBzdHJlZXQlMjBtYXAlMjBhZXJpYWwlMjB2aWV3fGVufDF8fHx8MTc3NDA5MDc3OXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Map"
          className="w-full h-full object-cover"
        />
        {/* Map overlay tint */}
        <div className="absolute inset-0 bg-blue-900/10" />

        {/* API badge */}
        <div
          className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-[8px]"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        >
          <span className="text-[10px] text-white" style={{ fontWeight: 600 }}>
            📡 Map API (mô phỏng)
          </span>
        </div>

        {/* User location */}
        <div
          className="absolute flex flex-col items-center"
          style={{ top: "48%", left: "50%", transform: "translate(-50%,-50%)" }}
        >
          <div className="w-5 h-5 rounded-full bg-blue-500 border-3 border-white shadow-lg flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-400/40 absolute" style={{ top: "-14px", left: "-14px" }} />
        </div>

        {/* Store markers */}
        {filtered.map((store) => (
          <button
            key={store.id}
            className="absolute flex flex-col items-center cursor-pointer"
            style={{ top: store.top, left: store.left, transform: "translate(-50%,-100%)" }}
            onClick={() => setSelectedStore(store)}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shadow-md border-2 border-white text-[14px]"
              style={{ backgroundColor: typeColors[store.type] }}
            >
              {typeIcons[store.type]}
            </div>
            <div
              className="mt-0.5 px-1.5 py-0.5 rounded-[4px] text-white"
              style={{ backgroundColor: typeColors[store.type], fontSize: 9, fontWeight: 700 }}
            >
              {store.distance}
            </div>
          </button>
        ))}
      </div>

      {/* ── Store list ── */}
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-4 space-y-3">
        <p
          className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px] mb-1"
          style={{ fontWeight: 600 }}
        >
          {filtered.length} cửa hàng trong bán kính 2km
        </p>

        {filtered.map((store) => (
          <button
            key={store.id}
            className="w-full text-left rounded-[16px] p-4 cursor-pointer border transition-all"
            style={{
              backgroundColor: selectedStore?.id === store.id ? "#FFF0F0" : "#F9F9F9",
              borderColor: selectedStore?.id === store.id ? "#FF383C" : "#F0F0F0",
            }}
            onClick={() => setSelectedStore(store === selectedStore ? null : store)}
          >
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0 text-[20px]"
                style={{ backgroundColor: typeColors[store.type] + "22" }}
              >
                {typeIcons[store.type]}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p
                    className="font-['Inter',sans-serif] text-black text-[14px]"
                    style={{ fontWeight: 700 }}
                  >
                    {store.name}
                  </p>
                  <span
                    className="flex-shrink-0 text-[11px] px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: store.open ? "#14AE5C22" : "#FF383C22",
                      color: store.open ? "#14AE5C" : "#FF383C",
                      fontWeight: 700,
                    }}
                  >
                    {store.open ? "Mở cửa" : "Đóng cửa"}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="text-[11px] px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: typeColors[store.type] + "22", color: typeColors[store.type], fontWeight: 600 }}
                  >
                    {store.type}
                  </span>
                  <span className="text-[12px] text-[#8E8E93]" style={{ fontWeight: 500 }}>
                    {store.distance}
                  </span>
                </div>

                <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[11px] mt-1" style={{ fontWeight: 400 }}>
                  {store.address}
                </p>

                <div className="flex items-center gap-1 mt-1">
                  <Stars rating={store.rating} />
                  <span className="text-[11px] text-[#8E8E93]">({store.rating})</span>
                </div>
              </div>
            </div>

            {/* Action buttons when selected */}
            {selectedStore?.id === store.id && (
              <div className="flex gap-2 mt-3">
                <button
                  className="flex-1 py-2 rounded-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: "#FF383C" }}
                  onClick={(e) => { e.stopPropagation(); navigate("/shopping"); }}
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M9 20a1 1 0 100 2 1 1 0 000-2zm11 0a1 1 0 100 2 1 1 0 000-2zM1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-white text-[12px]" style={{ fontWeight: 700 }}>
                    Đặt hàng
                  </span>
                </button>
                <button
                  className="flex-1 py-2 rounded-[10px] flex items-center justify-center gap-1.5 border border-[#FF383C] cursor-pointer"
                  style={{ backgroundColor: "white" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#FF383C"/>
                  </svg>
                  <span className="text-[#FF383C] text-[12px]" style={{ fontWeight: 700 }}>
                    Chỉ đường
                  </span>
                </button>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
