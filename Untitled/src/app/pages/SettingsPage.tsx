import { useNavigate } from "react-router";
import img3DAvatar from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import { BottomNav } from "../components/BottomNav";
import { AndroidStatusBar } from "../components/AndroidStatusBar";

const R = "'Roboto', sans-serif";
const primary = "#F58700";
const teal = "#2AD2C1";
const onSurface = "#1C1B1F";
const onSurfaceVariant = "#49454F";
const surfaceVariant = "#F3EDE4";
const outline = "#CAC4D0";

const menuSections = [
  {
    header: "Tài khoản",
    items: [
      { id: "profile", label: "Hồ sơ cá nhân", icon: "👤", path: "/profile", color: "#4F378A" },
      { id: "notification", label: "Thông báo", icon: "🔔", path: "/notifications", color: "#1C1B1F" },
      { id: "privacy", label: "Riêng tư & Bảo mật", icon: "🔒", path: null, color: "#1C1B1F" },
    ],
  },
  {
    header: "Ứng dụng",
    items: [
      { id: "community", label: "Cộng đồng", icon: "👥", path: "/community", color: teal },
      { id: "language", label: "Ngôn ngữ", icon: "🌐", path: null, color: "#1C1B1F" },
      { id: "help", label: "Trợ giúp & Hỗ trợ", icon: "❓", path: null, color: "#1C1B1F" },
    ],
  },
];

const chevronRight = (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
    <path d="M9 18l6-6-6-6" stroke="#79747E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function SettingsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#FFFBFE", fontFamily: R }}>

      {/* MD3 Large Top App Bar */}
      <div style={{ backgroundColor: teal }}>
        <AndroidStatusBar dark />
        <div style={{ height: 56, display: "flex", alignItems: "center", paddingLeft: 16 }}>
          <span style={{ fontFamily: R, fontSize: 22, fontWeight: 400, color: "white" }}>
            Cài đặt
          </span>
        </div>
      </div>

      {/* Profile hero */}
      <div
        style={{
          background: `linear-gradient(180deg, ${teal} 0%, ${teal}00 100%)`,
          paddingBottom: 0,
          flexShrink: 0,
        }}
      >
        <div style={{ backgroundColor: "#FFFBFE", borderRadius: "28px 28px 0 0", padding: "24px 20px 16px" }}>
          {/* MD3 User card */}
          <div
            style={{
              backgroundColor: surfaceVariant,
              borderRadius: 16,
              padding: 16,
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 4,
            }}
          >
            <button onClick={() => navigate("/profile")} style={{ border: "none", background: "none", padding: 0, cursor: "pointer" }}>
              <img
                src={img3DAvatar}
                alt="avatar"
                style={{ width: 56, height: 56, borderRadius: 28, objectFit: "cover", border: `2px solid ${primary}` }}
              />
            </button>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: R, fontSize: 16, fontWeight: 500, color: onSurface, letterSpacing: 0.15, margin: 0 }}>
                Nguyễn Khắc Trí
              </p>
              <p style={{ fontFamily: R, fontSize: 14, fontWeight: 400, color: onSurfaceVariant, margin: "2px 0 0" }}>
                nguyen.khactri@gmail.com
              </p>
            </div>
            <button
              onClick={() => navigate("/profile")}
              style={{
                backgroundColor: primary + "20", border: `1px solid ${primary}40`,
                borderRadius: 20, padding: "6px 16px", cursor: "pointer",
              }}
            >
              <span style={{ fontFamily: R, fontSize: 12, fontWeight: 500, color: primary }}>
                Sửa
              </span>
            </button>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", justifyContent: "space-around", padding: "12px 0" }}>
            {[
              { count: 0, label: "Đã lưu" },
              { count: 0, label: "Đánh giá" },
              { count: 0, label: "Bình luận" },
            ].map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ fontFamily: R, fontSize: 20, fontWeight: 500, color: onSurface }}>{stat.count}</span>
                <span style={{ fontFamily: R, fontSize: 12, fontWeight: 400, color: onSurfaceVariant, letterSpacing: 0.4 }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div className="flex-1 overflow-y-auto" style={{ backgroundColor: "#FFFBFE", padding: "0 16px 16px" }}>
        {menuSections.map((section) => (
          <div key={section.header} style={{ marginBottom: 16 }}>
            {/* Section header */}
            <p style={{ fontFamily: R, fontSize: 12, fontWeight: 500, color: primary, letterSpacing: 1.5, paddingLeft: 16, paddingTop: 16, paddingBottom: 4, textTransform: "uppercase" }}>
              {section.header}
            </p>

            {/* MD3 List */}
            <div style={{ backgroundColor: surfaceVariant, borderRadius: 16, overflow: "hidden" }}>
              {section.items.map((item, idx) => (
                <div key={item.id}>
                  <button
                    onClick={() => item.path && navigate(item.path)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center",
                      gap: 16, padding: "14px 16px",
                      background: "none", border: "none", cursor: item.path ? "pointer" : "default",
                      textAlign: "left",
                    }}
                  >
                    {/* Leading icon */}
                    <div style={{
                      width: 40, height: 40, borderRadius: 20,
                      backgroundColor: item.color + "20",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, fontSize: 20,
                    }}>
                      {item.icon}
                    </div>

                    {/* Label */}
                    <span style={{ fontFamily: R, fontSize: 16, fontWeight: 400, color: onSurface, flex: 1, letterSpacing: 0.15 }}>
                      {item.label}
                    </span>

                    {/* Trailing chevron */}
                    {item.path && chevronRight}
                  </button>

                  {idx < section.items.length - 1 && (
                    <div style={{ height: 1, backgroundColor: outline, marginLeft: 72, marginRight: 0 }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div style={{ marginTop: 8 }}>
          <button
            onClick={() => navigate("/login")}
            style={{
              width: "100%", height: 40, borderRadius: 20,
              backgroundColor: "#FF383C20",
              border: "1px solid #FF383C40",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#FF383C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontFamily: R, fontSize: 14, fontWeight: 500, color: "#FF383C", letterSpacing: 0.1 }}>
              ĐĂNG XUẤT
            </span>
          </button>
        </div>

        {/* App version */}
        <p style={{ fontFamily: R, fontSize: 12, color: onSurfaceVariant, textAlign: "center", marginTop: 24, letterSpacing: 0.4 }}>
          CookApp v1.0.0 · Android · Java + Firebase
        </p>
      </div>

      <BottomNav activeTab="settings" />
    </div>
  );
}