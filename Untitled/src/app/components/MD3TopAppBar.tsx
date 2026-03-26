import { useNavigate } from "react-router";
import { AndroidStatusBar } from "./AndroidStatusBar";

interface MD3TopAppBarProps {
  title?: string;
  showBack?: boolean;
  actions?: React.ReactNode;
  /** colored = colored header (e.g. primary color), default = white surface */
  variant?: "surface" | "colored";
  color?: string;
  onBack?: () => void;
}

const backArrowPath =
  "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z";

export function MD3TopAppBar({
  title,
  showBack = false,
  actions,
  variant = "surface",
  color,
  onBack,
}: MD3TopAppBarProps) {
  const navigate = useNavigate();

  const bg = color
    ? color
    : variant === "colored"
    ? "#F58700"
    : "#FFFBFE";

  const isLight = variant === "surface" && !color;
  const titleColor = isLight ? "#1C1B1F" : "white";
  const iconColor = isLight ? "#1C1B1F" : "white";

  return (
    <>
      {/* Status bar */}
      <div style={{ backgroundColor: bg }}>
        <AndroidStatusBar dark={!isLight} />
      </div>

      {/* App bar row */}
      <div
        className="flex items-center flex-shrink-0"
        style={{
          backgroundColor: bg,
          height: 56,
          paddingLeft: showBack ? 4 : 16,
          paddingRight: 4,
        }}
      >
        {/* Back button */}
        {showBack && (
          <button
            onClick={onBack ?? (() => navigate(-1))}
            className="cursor-pointer flex items-center justify-center"
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              flexShrink: 0,
              background: "transparent",
              border: "none",
            }}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d={backArrowPath} fill={iconColor} />
            </svg>
          </button>
        )}

        {/* Title */}
        {title && (
          <span
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: 22,
              fontWeight: 400,
              color: titleColor,
              letterSpacing: 0,
              flex: 1,
              marginLeft: showBack ? 4 : 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </span>
        )}

        {/* Action icons */}
        {actions && (
          <div className="flex items-center ml-auto">
            {actions}
          </div>
        )}
      </div>
    </>
  );
}

/** MD3 icon button (48×48 touch target) */
export function MD3IconButton({
  children,
  onClick,
  light = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="cursor-pointer flex items-center justify-center"
      style={{
        width: 48,
        height: 48,
        borderRadius: 24,
        background: "transparent",
        border: "none",
        color: light ? "white" : "#1C1B1F",
      }}
    >
      {children}
    </button>
  );
}
