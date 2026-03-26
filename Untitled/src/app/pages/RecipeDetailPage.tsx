import { useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router";
import imgThitKhoTauDetail from "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png";
import imgNemRanDetail from "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png";
import imgClockIcon from "figma:asset/0daa0648ac691ddd2b8c0e10ccae0fc95383ba65.png";
import imgShoppingIcon from "figma:asset/61106c1943292b3b2f18f7370cebd586b033e10b.png";
import imgShareIcon from "figma:asset/4c9882fdfe7a1c054891867f49941d61481b94c8.png";
import { BottomNav } from "../components/BottomNav";
import { ShoppingListModal } from "../components/ShoppingListModal";
import { getRecipeById } from "../data/recipes";

const backArrowSvg =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const heartSvg =
  "M15.5625 0C13.6791 0 12.0075 0.743438 10.875 2.02125C9.7425 0.743438 8.07094 0 6.1875 0C4.54708 0.00198478 2.97442 0.654518 1.81447 1.81447C0.654518 2.97442 0.00198478 4.54708 0 6.1875C0 12.9694 9.91969 18.3881 10.3416 18.6159C10.5055 18.7042 10.6888 18.7504 10.875 18.7504C11.0612 18.7504 11.2445 18.7042 11.4084 18.6159C11.8303 18.3881 21.75 12.9694 21.75 6.1875C21.748 4.54708 21.0955 2.97442 19.9355 1.81447C18.7756 0.654518 17.2029 0.00198478 15.5625 0ZM15.0478 13.3463C13.7421 14.4542 12.3464 15.4514 10.875 16.3275C9.40364 15.4514 8.00787 14.4542 6.70219 13.3463C4.67062 11.6034 2.25 8.94563 2.25 6.1875C2.25 5.14321 2.66484 4.14169 3.40327 3.40327C4.14169 2.66484 5.14321 2.25 6.1875 2.25C7.85625 2.25 9.25312 3.13125 9.83344 4.55063C9.9179 4.75754 10.0621 4.93461 10.2476 5.05925C10.4331 5.18389 10.6515 5.25045 10.875 5.25045C11.0985 5.25045 11.3169 5.18389 11.5024 5.05925C11.6879 4.93461 11.8321 4.75754 11.9166 4.55063C12.4969 3.13125 13.8938 2.25 15.5625 2.25C16.6068 2.25 17.6083 2.66484 18.3467 3.40327C19.0852 4.14169 19.5 5.14321 19.5 6.1875C19.5 8.94563 17.0794 11.6034 15.0478 13.3463Z";

const messageSvg =
  "M13.5 8.25C13.5 8.54837 13.3815 8.83452 13.1705 9.0455C12.9595 9.25647 12.6734 9.375 12.375 9.375H6.375C6.07663 9.375 5.79048 9.25647 5.5795 9.0455C5.36853 8.83452 5.25 8.54837 5.25 8.25C5.25 7.95163 5.36853 7.66548 5.5795 7.4545C5.79048 7.24353 6.07663 7.125 6.375 7.125H12.375C12.6734 7.125 12.9595 7.24353 13.1705 7.4545C13.3815 7.66548 13.5 7.95163 13.5 8.25ZM12.375 10.875H6.375C6.07663 10.875 5.79048 10.9935 5.5795 11.2045C5.36853 11.4155 5.25 11.7016 5.25 12C5.25 12.2984 5.36853 12.5845 5.5795 12.7955C5.79048 13.0065 6.07663 13.125 6.375 13.125H12.375C12.6734 13.125 12.9595 13.0065 13.1705 12.7955C13.3815 12.5845 13.5 12.2984 13.5 12C13.5 11.7016 13.3815 11.4155 13.1705 11.2045C12.9595 10.9935 12.6734 10.875 12.375 10.875ZM19.5 9.75C19.4973 12.335 18.4692 14.8134 16.6413 16.6413C14.8134 18.4692 12.335 19.4973 9.75 19.5H1.84406C1.35514 19.4995 0.886383 19.3051 0.540661 18.9593C0.19494 18.6136 0.000496369 18.1449 0 17.6559V9.75C0 7.16414 1.02723 4.68419 2.85571 2.85571C4.68419 1.02723 7.16414 0 9.75 0C12.3359 0 14.8158 1.02723 16.6443 2.85571C18.4728 4.68419 19.5 7.16414 19.5 9.75ZM17.25 9.75C17.25 7.76088 16.4598 5.85322 15.0533 4.4467C13.6468 3.04018 11.7391 2.25 9.75 2.25C7.76088 2.25 5.85322 3.04018 4.4467 4.4467C3.04018 5.85322 2.25 7.76088 2.25 9.75V17.25H9.75C11.7384 17.2478 13.6448 16.4569 15.0508 15.0508C16.4569 13.6448 17.2478 11.7384 17.25 9.75Z";

const playCircleOuter =
  "M22.9366 44.0986C34.4996 44.0986 43.8733 34.6745 43.8733 23.0493C43.8733 11.4241 34.4996 2 22.9366 2C11.3737 2 2 11.4241 2 23.0493C2 34.6745 11.3737 44.0986 22.9366 44.0986Z";

const playCircleInner = "M18.7493 14.6296L31.3113 23.0493L18.7493 31.469V14.6296Z";

const detailImageMap: Record<string, string> = {
  "thit-kho-tau": imgThitKhoTauDetail,
  "nem-ran": imgNemRanDetail,
};

export default function RecipeDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const recipe = getRecipeById(id || "");

  const [servings, setServings] = useState(recipe?.servings ?? 3);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<"ingredients" | "nutrition">("ingredients");
  const [showShoppingList, setShowShoppingList] = useState(false);

  // Draggable floating button state
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragging = useRef(false);
  const startPointer = useRef({ x: 0, y: 0 });
  const startPos = useRef({ x: 0, y: 0 });
  const moved = useRef(false);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    moved.current = false;
    startPointer.current = { x: e.clientX, y: e.clientY };
    startPos.current = { ...pos };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    e.preventDefault();
  }, [pos]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - startPointer.current.x;
    const dy = e.clientY - startPointer.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved.current = true;
    setPos({ x: startPos.current.x + dx, y: startPos.current.y + dy });
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    if (!moved.current) {
      // treat as tap → navigate
      navigate(`/cook/${recipe?.id}/step/1`);
    }
  }, [navigate, recipe]);

  if (!recipe) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-white">
        <p className="font-['Inter',sans-serif] text-gray-500">Không tìm thấy công thức</p>
        <button onClick={() => navigate("/")} className="mt-4 text-[#F58700] cursor-pointer">
          Quay lại
        </button>
      </div>
    );
  }

  const detailImage = detailImageMap[recipe.id] || recipe.detailImage;

  return (
    <div className="flex flex-col h-full bg-white" style={{ position: "relative" }}>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Back button */}
        <div className="px-4 pt-10 pb-2">
          <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
            <svg width="19" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
              <path d={backArrowSvg} fill="#1A1A1A" />
            </svg>
          </button>
        </div>

        {/* Recipe title and meta */}
        <div className="px-4 pb-3">
          <h1
            className="font-['Be_Vietnam_Pro',sans-serif] text-[24px] text-black leading-tight"
            style={{ fontWeight: 500 }}
          >
            {recipe.name}
          </h1>
          <p className="font-['Be_Vietnam_Pro',sans-serif] text-[15px] text-black mt-1" style={{ fontWeight: 500 }}>
            {recipe.author}
          </p>

          {/* Time, difficulty, icons row */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1.5">
              <img src={imgClockIcon} alt="time" className="w-5 h-5 object-contain" />
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] text-black" style={{ fontWeight: 500 }}>
                {recipe.time}
              </span>
            </div>
            <div className="w-[1px] h-4 bg-black" />
            <span className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] text-black" style={{ fontWeight: 500 }}>
              {recipe.difficulty}
            </span>

            <div className="ml-auto flex items-center gap-3">
              <button
                className="cursor-pointer"
                onClick={() => setIsLiked(!isLiked)}
              >
                <svg width="22" height="19" fill="none" viewBox="0 0 21.75 18.7504">
                  <path d={heartSvg} fill={isLiked ? "#F58700" : "#1A1A1A"} />
                </svg>
              </button>
              <button className="cursor-pointer">
                <img src={imgShareIcon} alt="share" className="w-7 h-7 object-contain" />
              </button>
              <button className="cursor-pointer">
                <svg width="22" height="22" fill="none" viewBox="0 0 19.5 19.5">
                  <path d={messageSvg} fill="#1A1A1A" />
                </svg>
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="mt-3 bg-[#D9D9D9] rounded-lg p-3">
            <p className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] text-black" style={{ fontWeight: 500 }}>
              Mô tả
            </p>
            <p className="font-['Inter',sans-serif] text-[14px] text-black mt-1">
              {recipe.description}
            </p>
          </div>

          {/* Rating */}
          <button
            className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] text-black mt-3 cursor-pointer text-left hover:underline"
            style={{ fontWeight: 500 }}
            onClick={() => navigate(`/recipe/${recipe.id}/reviews`)}
          >
            Đánh giá: {recipe.rating}/5 ⭐ &nbsp;
            <span className="text-[#BF6A02] text-[12px]">Xem đánh giá</span>
          </button>
        </div>

        {/* Food image */}
        <div className="relative mx-4 mb-4 rounded-xl overflow-hidden">
          <img
            src={detailImage}
            alt={recipe.name}
            className="w-full h-[246px] object-cover"
          />
          {/* Play circle overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="cursor-pointer">
              <svg width="51" height="51" fill="none" viewBox="0 0 43.8733 44.0986">
                <path d={playCircleOuter} stroke="#BF6A02" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d={playCircleInner} stroke="#BF6A02" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Servings row — Let's cook removed from here */}
        <div className="px-4 mb-4 flex items-center">
          {/* Servings */}
          <div className="flex items-center gap-3">
            <div className="bg-[#D9D9D9] rounded-full px-4 py-1.5 flex items-center gap-2">
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-[14px] text-black" style={{ fontWeight: 500 }}>
                Số khẩu phần ăn
              </span>
            </div>
            <button
              className="w-[20px] h-[26px] flex items-center justify-center cursor-pointer"
              onClick={() => setServings((s) => Math.max(1, s - 1))}
            >
              <div className="w-5 h-6 rounded-b-full bg-[#FF7043] flex items-center justify-center">
                <span className="text-white font-['Be_Vietnam_Pro',sans-serif]" style={{ fontWeight: 500 }}>-</span>
              </div>
            </button>
            <span className="font-['Be_Vietnam_Pro',sans-serif] text-[24px] text-black text-center min-w-[24px]" style={{ fontWeight: 500 }}>
              {servings}
            </span>
            <button
              className="w-5 h-6 rounded-full bg-[#FF7043] flex items-center justify-center cursor-pointer"
              onClick={() => setServings((s) => s + 1)}
            >
              <span className="text-white font-['Be_Vietnam_Pro',sans-serif]" style={{ fontWeight: 500 }}>+</span>
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="border-b border-black mx-0 mb-4">
          <div className="flex">
            <button
              className={`flex-1 py-3 font-['Be_Vietnam_Pro',sans-serif] text-[20px] text-black cursor-pointer transition-colors ${
                activeTab === "ingredients" ? "bg-[#f5f5f5]" : ""
              }`}
              onClick={() => setActiveTab("ingredients")}
            >
              Nguyên liệu
            </button>
            <button
              className={`flex-1 py-3 font-['Be_Vietnam_Pro',sans-serif] text-[20px] text-black cursor-pointer transition-colors ${
                activeTab === "nutrition" ? "bg-[#f5f5f5]" : ""
              }`}
              onClick={() => setActiveTab("nutrition")}
            >
              Dinh dưỡng
            </button>
          </div>
        </div>

        {/* Tab content */}
        <div className="px-4 mb-4">
          {activeTab === "ingredients" ? (
            <div className="space-y-2">
              {recipe.ingredients.map((ing, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[15px] text-black" style={{ fontWeight: 500 }}>
                    {ing.name}
                  </span>
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[15px] text-gray-600">
                    {ing.amount}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {recipe.nutrition.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[15px] text-black" style={{ fontWeight: 500 }}>
                    {item.label}
                  </span>
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[15px] text-gray-600">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shopping list button */}
        <div className="px-4 mb-4">
          <div className="border-t border-black pt-3 flex justify-center">
            <button
              className="bg-[#E4D8C8] rounded-[80px] px-6 py-2.5 flex items-center gap-2 cursor-pointer"
              onClick={() => setShowShoppingList(true)}
            >
              <span className="font-['Inter',sans-serif] text-black text-[18px]">
                Danh sách mua sắm
              </span>
              <img src={imgShoppingIcon} alt="shopping" className="w-7 h-7 object-contain" />
            </button>
          </div>
        </div>

        {/* Steps section */}
        <div className="mb-4">
          <div className="bg-[#CCB6B6] rounded-[12px] mx-0 py-3 px-4 mb-4">
            <h2 className="font-['Be_Vietnam_Pro',sans-serif] text-[24px] text-black text-center" style={{ fontWeight: 600 }}>
              Các bước thực hiện
            </h2>
          </div>

          <div className="bg-[#CCB6B6] mx-0 rounded-[16px] px-4 py-4 space-y-4">
            {recipe.steps.map((step) => (
              <div key={step.id} className="flex items-start gap-3">
                {/* Step number circle */}
                <div className="w-11 h-11 rounded-full bg-[#D9D9D9] flex items-center justify-center flex-shrink-0">
                  <span className="font-['Inter',sans-serif] text-[20px] text-black text-center">
                    {step.id}
                  </span>
                </div>
                {/* Step text */}
                <div className="flex-1 bg-[#D9D9D9] rounded-[16px] px-3 py-2">
                  <p className="font-['Inter',sans-serif] text-[14px] text-black leading-relaxed">
                    {step.shortDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-4" />
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="recipes" />

      {/* 🔥 Floating draggable Let's Cook button */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{
          position: "absolute",
          bottom: 80 + (-pos.y),
          right: 20 + (-pos.x),
          zIndex: 30,
          touchAction: "none",
          userSelect: "none",
          cursor: dragging.current ? "grabbing" : "grab",
        }}
      >
        <div
          style={{
            backgroundColor: "#BF6A02",
            borderRadius: 80,
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 12,
            paddingBottom: 12,
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 4px 16px rgba(191,106,2,0.45)",
          }}
        >
          <span style={{ fontFamily: "'Inter', sans-serif", color: "white", fontSize: 18 }}>
            Let's cook
          </span>
          <svg width="12" height="14" fill="none" viewBox="0 0 11 14">
            <path d="M0 14V0L11 7L0 14Z" fill="#FEF7FF" />
          </svg>
        </div>
        {/* Subtle drag hint */}
        <div style={{ textAlign: "center", marginTop: 3 }}>
          <span style={{ fontSize: 9, color: "#BF6A02", opacity: 0.6, fontFamily: "'Roboto', sans-serif" }}>
            ✥ kéo để di chuyển
          </span>
        </div>
      </div>

      {/* Shopping List Modal */}
      <ShoppingListModal
        recipeName={recipe.name}
        ingredients={recipe.ingredients}
        open={showShoppingList}
        onClose={() => setShowShoppingList(false)}
        onAddToCart={(selected) => {
          console.log("Added to cart:", selected);
          setShowShoppingList(false);
        }}
      />
    </div>
  );
}