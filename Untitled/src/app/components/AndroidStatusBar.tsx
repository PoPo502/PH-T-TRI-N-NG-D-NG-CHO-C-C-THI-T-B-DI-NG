import { useState, useEffect } from "react";

interface AndroidStatusBarProps {
  dark?: boolean; // dark = white icons (for dark/colored headers)
}

export function AndroidStatusBar({ dark = false }: AndroidStatusBarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", hour12: false })
      );
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  const iconColor = dark ? "white" : "#1C1B1F";

  return (
    <div
      className="flex-shrink-0 flex items-center justify-between px-4"
      style={{ height: 28, backgroundColor: "transparent" }}
    >
      {/* Time */}
      <span
        style={{
          fontFamily: "'Roboto', sans-serif",
          fontSize: 12,
          fontWeight: 700,
          color: iconColor,
          letterSpacing: 0.2,
        }}
      >
        {time || "9:41"}
      </span>

      {/* Right icons */}
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="8" width="3" height="4" rx="0.5" fill={iconColor} fillOpacity="0.4" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" fill={iconColor} fillOpacity="0.6" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" fill={iconColor} />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill={iconColor} />
        </svg>

        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5C8.83 9.5 9.5 10.17 9.5 11C9.5 11.83 8.83 12.5 8 12.5C7.17 12.5 6.5 11.83 6.5 11C6.5 10.17 7.17 9.5 8 9.5Z" fill={iconColor} />
          <path d="M8 6C9.86 6 11.54 6.79 12.74 8.05L14.14 6.65C12.57 5.05 10.4 4 8 4C5.6 4 3.43 5.05 1.86 6.65L3.26 8.05C4.46 6.79 6.14 6 8 6Z" fill={iconColor} fillOpacity="0.6" />
          <path d="M8 2.5C11.07 2.5 13.84 3.79 15.78 5.88L15.82 5.84L15.9 5.76L16 5.66L15.94 5.6C13.87 3.35 10.98 2 7.76 2C4.54 2 1.65 3.35-0.42 5.6L-0.48 5.66L-0.38 5.76L-0.3 5.84L-0.26 5.88C1.68 3.79 4.45 2.5 7.52 2.5H8Z" fill={iconColor} fillOpacity="0.3" />
        </svg>

        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke={iconColor} strokeOpacity="0.35" />
          <rect x="22" y="3.5" width="2.5" height="5" rx="1.25" fill={iconColor} fillOpacity="0.4" />
          <rect x="2" y="2" width="16" height="8" rx="1.5" fill={iconColor} />
        </svg>
      </div>
    </div>
  );
}
