import { useState } from "react";
import { useNavigate } from "react-router";
import { AndroidStatusBar } from "../components/AndroidStatusBar";
import { AndroidGestureBar } from "../components/AndroidGestureBar";

const chefHatPath =
  "M17 21C17.2652 21 17.5196 20.8946 17.7071 20.7071C17.8946 20.5196 18 20.2652 18 20V14.65C18 14.193 18.316 13.806 18.727 13.609C19.578 13.2031 20.2582 12.5095 20.6476 11.6509C21.0371 10.7922 21.1106 9.8236 20.8554 8.91596C20.6002 8.00832 20.0326 7.22 19.2527 6.69015C18.4728 6.16029 17.5308 5.92294 16.593 6.02C16.2068 5.12221 15.5659 4.3573 14.7496 3.81984C13.9333 3.28238 12.9773 2.99594 12 2.99594C11.0227 2.99594 10.0667 3.28238 9.25043 3.81984C8.43413 4.3573 7.79324 5.12221 7.407 6.02C6.46958 5.92362 5.52824 6.1613 4.74893 6.69114C3.96963 7.22097 3.40241 8.00894 3.14729 8.9161C2.89216 9.82327 2.96551 10.7914 3.3544 11.6498C3.7433 12.5081 4.42276 13.2016 5.273 13.608C5.684 13.806 6 14.193 6 14.649V20C6 20.2652 6.10536 20.5196 6.29289 20.7071C6.48043 20.8946 6.73478 21 7 21H17Z";

const R = "'Roboto', sans-serif";
const primary = "#F58700";
const teal = "#2AD2C1";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: teal, fontFamily: R }}>
      {/* Status bar */}
      <AndroidStatusBar dark />

      {/* Hero */}
      <div className="flex flex-col items-center justify-end pb-8 pt-4 flex-shrink-0" style={{ minHeight: 240 }}>
        <div
          className="flex items-center justify-center mb-5"
          style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: "rgba(255,255,255,0.25)" }}
        >
          <div
            className="flex items-center justify-center"
            style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: "white" }}
          >
            <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
              <path d={chefHatPath} stroke={teal} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M6 17H18" stroke={teal} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <h1 style={{ fontFamily: R, fontSize: 28, fontWeight: 400, color: "white", letterSpacing: 0, textAlign: "center" }}>
          Chào mừng trở lại!
        </h1>
        <p style={{ fontFamily: R, fontSize: 14, fontWeight: 400, color: "rgba(255,255,255,0.8)", letterSpacing: 0.25, marginTop: 6 }}>
          Đăng nhập để tiếp tục nấu ăn
        </p>
      </div>

      {/* MD3 Bottom sheet style card */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ backgroundColor: "#FFFBFE", borderRadius: "28px 28px 0 0" }}
      >
        <div style={{ padding: "32px 24px 24px" }}>
          {/* Drag handle */}
          <div style={{ width: 32, height: 4, borderRadius: 2, backgroundColor: "#CAC4D0", margin: "0 auto 28px" }} />

          <h2 style={{ fontFamily: R, fontSize: 22, fontWeight: 400, color: "#1C1B1F", marginBottom: 24 }}>
            Đăng nhập
          </h2>

          {/* Email field (MD3 Outlined) */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontFamily: R, fontSize: 12, fontWeight: 400, color: "#49454F", letterSpacing: 0.4, display: "block", marginBottom: 4 }}>
              Email
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                placeholder="email@cua.ban"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  fontFamily: R, fontSize: 16, width: "100%", height: 56,
                  borderRadius: 4, border: "1px solid #79747E",
                  paddingLeft: 48, paddingRight: 16,
                  outline: "none", color: "#1C1B1F",
                  backgroundColor: "transparent", boxSizing: "border-box",
                }}
              />
              <svg style={{ position: "absolute", left: 14, top: 18 }} width="20" height="16" fill="none" viewBox="0 0 20 16">
                <rect x="1" y="1" width="18" height="14" rx="2" stroke="#79747E" strokeWidth="1.5" />
                <path d="M1 4L10 9.5L19 4" stroke="#79747E" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Password field */}
          <div style={{ marginBottom: 8 }}>
            <label style={{ fontFamily: R, fontSize: 12, fontWeight: 400, color: "#49454F", letterSpacing: 0.4, display: "block", marginBottom: 4 }}>
              Mật khẩu
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  fontFamily: R, fontSize: 16, width: "100%", height: 56,
                  borderRadius: 4, border: "1px solid #79747E",
                  paddingLeft: 48, paddingRight: 48,
                  outline: "none", color: "#1C1B1F",
                  backgroundColor: "transparent", boxSizing: "border-box",
                }}
              />
              <svg style={{ position: "absolute", left: 14, top: 18 }} width="18" height="20" fill="none" viewBox="0 0 16 20">
                <rect x="1" y="8" width="14" height="11" rx="2" stroke="#79747E" strokeWidth="1.5" />
                <path d="M4 8V5C4 2.79 5.79 1 8 1C10.21 1 12 2.79 12 5V8" stroke="#79747E" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: 16, background: "none", border: "none", cursor: "pointer" }}>
                <svg width="22" height="16" fill="none" viewBox="0 0 22 16">
                  <path d="M1 8S4.5 1 11 1 21 8 21 8 17.5 15 11 15 1 8 1 8z" stroke="#79747E" strokeWidth="1.5"/>
                  <circle cx="11" cy="8" r="3" stroke="#79747E" strokeWidth="1.5"/>
                  {showPass && <line x1="3" y1="1" x2="19" y2="15" stroke="#79747E" strokeWidth="1.5" strokeLinecap="round"/>}
                </svg>
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 24 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer" }}>
              <span style={{ fontFamily: R, fontSize: 14, fontWeight: 500, color: primary, letterSpacing: 0.1 }}>
                Quên mật khẩu?
              </span>
            </button>
          </div>

          {/* MD3 Filled button */}
          <button
            onClick={() => navigate("/")}
            style={{
              width: "100%", height: 40, borderRadius: 20,
              backgroundColor: primary, border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <span style={{ fontFamily: R, fontSize: 14, fontWeight: 500, color: "white", letterSpacing: 0.1 }}>
              ĐĂNG NHẬP
            </span>
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, backgroundColor: "#CAC4D0" }} />
            <span style={{ fontFamily: R, fontSize: 12, color: "#49454F", letterSpacing: 0.4 }}>Hoặc tiếp tục với</span>
            <div style={{ flex: 1, height: 1, backgroundColor: "#CAC4D0" }} />
          </div>

          {/* MD3 Tonal buttons */}
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            {[
              { label: "Google", color: "#4285F4" },
              { label: "Facebook", color: "#1877F2" },
            ].map((s) => (
              <button
                key={s.label}
                style={{
                  flex: 1, height: 40, borderRadius: 20,
                  backgroundColor: s.color + "15",
                  border: `1px solid ${s.color}40`,
                  cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: R, fontSize: 14, fontWeight: 500, color: s.color, letterSpacing: 0.1 }}>
                  {s.label}
                </span>
              </button>
            ))}
          </div>

          {/* Register */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
            <span style={{ fontFamily: R, fontSize: 14, color: "#49454F" }}>Chưa có tài khoản?</span>
            <button onClick={() => navigate("/register")} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <span style={{ fontFamily: R, fontSize: 14, fontWeight: 500, color: primary }}>Đăng ký</span>
            </button>
          </div>
        </div>

        <AndroidGestureBar />
      </div>
    </div>
  );
}
