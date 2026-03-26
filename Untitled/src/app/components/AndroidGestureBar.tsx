/** Android gesture navigation bar (bottom pill) */
export function AndroidGestureBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center"
      style={{ height: 20, backgroundColor: "transparent" }}
    >
      <div
        style={{
          width: 134,
          height: 5,
          borderRadius: 100,
          backgroundColor: light ? "rgba(255,255,255,0.6)" : "rgba(28,27,31,0.18)",
        }}
      />
    </div>
  );
}
