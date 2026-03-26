import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    /* Outer: simulate Android device on desktop */
    <div
      style={{
        minHeight: "100dvh",
        backgroundColor: "#E8DEF8", // MD3 purple-tinted background
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      {/* Android device shell */}
      <div
        style={{
          width: "100%",
          maxWidth: 393,
          height: "100dvh",
          maxHeight: "100dvh",
          backgroundColor: "#FFFBFE", // MD3 surface
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
          /* Phone border on large screens */
          boxShadow: "0 0 0 1px #CAC4D0, 0 8px 40px rgba(0,0,0,0.25)",
          borderRadius: window.innerWidth > 430 ? 40 : 0,
        }}
      >
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
