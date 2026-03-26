import { useNavigate } from "react-router";
import svgPaths from "../../imports/svg-79sfphtl0o";
import { AndroidStatusBar } from "../components/AndroidStatusBar";
import { AndroidGestureBar } from "../components/AndroidGestureBar";

const R = "'Roboto', sans-serif";
const teal = "#2AD2C1";

type Notification = {
  id: string;
  timeAgo: string;
  message: string;
  read: boolean;
  type: "like" | "comment" | "system";
};

const notifications: Notification[] = [
  { id: "1", timeAgo: "1 ngày trước", message: "Lê Tiến Dương đã thích bài viết của bạn", read: false, type: "like" },
  { id: "2", timeAgo: "1 giờ trước", message: "Lê Tiến Dương đã bình luận bài viết của bạn", read: false, type: "comment" },
  { id: "3", timeAgo: "2 giờ trước", message: "Phạm Đức Quân đã thích bài viết của bạn", read: true, type: "like" },
  { id: "4", timeAgo: "1 ngày trước", message: "Nguyễn Khắc Trí đã bình luận bài viết của bạn", read: true, type: "comment" },
  { id: "5", timeAgo: "2 ngày trước", message: "Lê Tiến Dương đã thích công thức Gỏi cuốn của bạn", read: true, type: "like" },
  { id: "6", timeAgo: "3 ngày trước", message: "Hệ thống: Chào mừng bạn đến với CookApp!", read: true, type: "system" },
];

export default function NotificationPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#FFFBFE", fontFamily: R }}>

      {/* Teal wave header — giống Figma */}
      <div className="relative flex-shrink-0" style={{ height: 130, overflow: "hidden" }}>
        <svg
          className="absolute block w-full h-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 402 130"
        >
          <path d={svgPaths.p387c2780} fill={teal} />
        </svg>

        {/* Status bar nằm trên wave */}
        <div className="relative">
          <AndroidStatusBar dark />
        </div>

        {/* Back arrow */}
        <button
          onClick={() => navigate(-1)}
          className="absolute cursor-pointer flex items-center justify-center"
          style={{ left: 12, top: 67, width: 40, height: 40, background: "none", border: "none" }}
        >
          <svg width="19" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="#1A1A1A" />
          </svg>
        </button>

        {/* Bell icon + Title — căn giữa như Figma */}
        <div
          className="absolute flex items-center justify-center gap-2"
          style={{ left: "50%", top: 110, transform: "translate(-50%, -50%)" }}
        >
          <svg width="28" height="34" fill="none" viewBox="0 0 16 20">
            <path d={svgPaths.p15aa46c0} fill="#1D1B20" />
          </svg>
          <span
            style={{
              fontFamily: R,
              fontSize: 20,
              fontWeight: 600,
              color: "#000",
              whiteSpace: "nowrap",
            }}
          >
            Thông báo
          </span>
        </div>
      </div>

      {/* Notification list */}
      <div className="flex-1 overflow-y-auto">
        {notifications.map((notif) => (
          <div key={notif.id}>
            <div
              className="flex items-start gap-3 cursor-pointer"
              style={{
                padding: "14px 16px",
                backgroundColor: notif.read ? "transparent" : "#E8F5FD",
              }}
            >
              {/* Icon badge */}
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor:
                    notif.type === "like"
                      ? "#FFE4E4"
                      : notif.type === "comment"
                      ? "#E4F0FF"
                      : "#E4F7E4",
                  marginTop: 2,
                }}
              >
                <span style={{ fontSize: 18 }}>
                  {notif.type === "like" ? "❤️" : notif.type === "comment" ? "💬" : "🔔"}
                </span>
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: R,
                    fontSize: 14,
                    fontWeight: notif.read ? 400 : 600,
                    color: "#1C1B1F",
                    margin: 0,
                    lineHeight: 1.4,
                  }}
                >
                  {notif.message}
                </p>
                <p
                  style={{
                    fontFamily: R,
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#0090FF",
                    margin: "4px 0 0",
                    letterSpacing: 0.2,
                  }}
                >
                  {notif.timeAgo}
                </p>
              </div>

              {/* Unread dot */}
              {!notif.read && (
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: teal,
                    flexShrink: 0,
                    marginTop: 6,
                  }}
                />
              )}
            </div>

            {/* Divider — y hệt Figma */}
            <div style={{ height: 1, backgroundColor: "#D9D9D9", marginLeft: 12, marginRight: 12 }} />
          </div>
        ))}
      </div>

      <AndroidGestureBar />
    </div>
  );
}