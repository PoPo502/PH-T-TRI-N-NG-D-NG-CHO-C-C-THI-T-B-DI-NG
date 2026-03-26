import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import imgBanhCan from "figma:asset/1ed240178a1153065e82b73ee77ee46bbc7f6ea2.png";
import imgBanhCanh from "figma:asset/e8c0af790d6f4fb6358c34d62fd08069774ef288.png";
import imgRectangle6 from "figma:asset/a802a8947a870f78726559a35594ed352a5d5ffe.png";
import imgRectangle7 from "figma:asset/6390c4df5b9668da8b88d7de3be6af6ff9100f53.png";
import { BottomNav } from "../components/BottomNav";
import { recipes } from "../data/recipes";

const backArrow =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const searchIconPath =
  "M17.75 17L13.7625 13.1937M15.9167 8.25C15.9167 12.116 12.6334 15.25 8.58333 15.25C4.53325 15.25 1.25 12.116 1.25 8.25C1.25 4.38401 4.53325 1.25 8.58333 1.25C12.6334 1.25 15.9167 4.38401 15.9167 8.25Z";

const heartPath =
  "M15.5625 0C13.6791 0 12.0075 0.743438 10.875 2.02125C9.7425 0.743438 8.07094 0 6.1875 0C4.54708 0.00198478 2.97442 0.654518 1.81447 1.81447C0.654518 2.97442 0.00198478 4.54708 0 6.1875C0 12.9694 9.91969 18.3881 10.3416 18.6159C10.5055 18.7042 10.6888 18.7504 10.875 18.7504C11.0612 18.7504 11.2445 18.7042 11.4084 18.6159C11.8303 18.3881 21.75 12.9694 21.75 6.1875C21.748 4.54708 21.0955 2.97442 19.9355 1.81447C18.7756 0.654518 17.2029 0.00198478 15.5625 0ZM15.0478 13.3463C13.7421 14.4542 12.3464 15.4514 10.875 16.3275C9.40364 15.4514 8.00787 14.4542 6.70219 13.3463C4.67062 11.6034 2.25 8.94563 2.25 6.1875C2.25 5.14321 2.66484 4.14169 3.40327 3.40327C4.14169 2.66484 5.14321 2.25 6.1875 2.25C7.85625 2.25 9.25312 3.13125 9.83344 4.55063C9.9179 4.75754 10.0621 4.93461 10.2476 5.05925C10.4331 5.18389 10.6515 5.25045 10.875 5.25045C11.0985 5.25045 11.3169 5.18389 11.5024 5.05925C11.6879 4.93461 11.8321 4.75754 11.9166 4.55063C12.4969 3.13125 13.8938 2.25 15.5625 2.25C16.6068 2.25 17.6083 2.66484 18.3467 3.40327C19.0852 4.14169 19.5 5.14321 19.5 6.1875C19.5 8.94563 17.0794 11.6034 15.0478 13.3463Z";

const messagePath =
  "M13.5 8.25C13.5 8.54837 13.3815 8.83452 13.1705 9.0455C12.9595 9.25647 12.6734 9.375 12.375 9.375H6.375C6.07663 9.375 5.79048 9.25647 5.5795 9.0455C5.36853 8.83452 5.25 8.54837 5.25 8.25C5.25 7.95163 5.36853 7.66548 5.5795 7.4545C5.79048 7.24353 6.07663 7.125 6.375 7.125H12.375C12.6734 7.125 12.9595 7.24353 13.1705 7.4545C13.3815 7.66548 13.5 7.95163 13.5 8.25ZM12.375 10.875H6.375C6.07663 10.875 5.79048 10.9935 5.5795 11.2045C5.36853 11.4155 5.25 11.7016 5.25 12C5.25 12.2984 5.36853 12.5845 5.5795 12.7955C5.79048 13.0065 6.07663 13.125 6.375 13.125H12.375C12.6734 13.125 12.9595 13.0065 13.1705 12.7955C13.3815 12.5845 13.5 12.2984 13.5 12C13.5 11.7016 13.3815 11.4155 13.1705 11.2045C12.9595 10.9935 12.6734 10.875 12.375 10.875ZM19.5 9.75C19.4973 12.335 18.4692 14.8134 16.6413 16.6413C14.8134 18.4692 12.335 19.4973 9.75 19.5H1.84406C1.35514 19.4995 0.886383 19.3051 0.540661 18.9593C0.19494 18.6136 0.000496369 18.1449 0 17.6559V9.75C0 7.16414 1.02723 4.68419 2.85571 2.85571C4.68419 1.02723 7.16414 0 9.75 0C12.3359 0 14.8158 1.02723 16.6443 2.85571C18.4728 4.68419 19.5 7.16414 19.5 9.75ZM17.25 9.75C17.25 7.76088 16.4598 5.85322 15.0533 4.4467C13.6468 3.04018 11.7391 2.25 9.75 2.25C7.76088 2.25 5.85322 3.04018 4.4467 4.4467C3.04018 5.85322 2.25 7.76088 2.25 9.75V17.25H9.75C11.7384 17.2478 13.6448 16.4569 15.0508 15.0508C16.4569 13.6448 17.2478 11.7384 17.25 9.75Z";

const downArrowPath =
  "M13.06 16.06C12.7788 16.3409 12.3975 16.4987 12 16.4987C11.6025 16.4987 11.2213 16.3409 10.94 16.06L5.282 10.404C5.00074 10.1226 4.84278 9.741 4.84287 9.34315C4.84297 8.94529 5.00111 8.56376 5.2825 8.2825C5.56389 8.00124 5.9455 7.84328 6.34335 7.84337C6.74121 7.84347 7.12274 8.00161 7.404 8.283L12 12.879L16.596 8.283C16.8788 8.00963 17.2576 7.85825 17.6509 7.86149C18.0442 7.86472 18.4205 8.02229 18.6987 8.30027C18.977 8.57826 19.1349 8.9544 19.1385 9.3477C19.1421 9.74099 18.9911 10.12 18.718 10.403L13.061 16.061L13.06 16.06Z";

const difficulties = ["Tất cả", "Dễ", "Trung bình", "Khó"];

const suggestions = [
  "bột gạo",
  "bánh bột gạo chiên trứng",
  "bánh rán bột gạo",
  "bánh cuốn bột gạo",
  "bì thính gạo",
];

const extraRecipes = [
  {
    id: "banh-can",
    name: "Bánh căn",
    calories: "450.9",
    time: "30 phút",
    likes: 200,
    comments: 20,
    img: imgBanhCan,
  },
  {
    id: "banh-canh",
    name: "Bánh canh",
    calories: "450.9",
    time: "25 phút",
    likes: 200,
    comments: 20,
    img: imgBanhCanh,
  },
];

// Filter modal
function FilterModal({ onClose }: { onClose: () => void }) {
  const [include, setInclude] = useState("");
  const [exclude, setExclude] = useState("");
  const [diet, setDiet] = useState("Ăn chay");
  const [showDietPicker, setShowDietPicker] = useState(false);
  const diets = ["Ăn chay", "Thuần chay", "Keto", "Gluten-free"];

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[360px] rounded-[37px] overflow-hidden flex flex-col"
        style={{ backgroundColor: "#D9D9D9", maxHeight: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <button
            className="w-8 h-8 bg-black rounded-full flex items-center justify-center cursor-pointer text-white"
            onClick={onClose}
          >
            ✕
          </button>
          <h2
            className="font-['Inter',sans-serif] text-black text-[22px] flex-1 text-center"
            style={{ fontWeight: 400 }}
          >
            Sàng Lọc
          </h2>
          <div className="w-8" />
        </div>

        <div className="overflow-y-auto px-5 pb-8 flex flex-col gap-5">
          {/* Include */}
          <div>
            <p className="font-['Inter',sans-serif] text-black text-[18px] mb-2">
              Hiển thị các món có:
            </p>
            <div className="bg-white border border-black rounded-[80px] flex items-center px-3 py-2.5 gap-2">
              <svg width="18" height="17" fill="none" viewBox="0 0 19 18.25">
                <path
                  d={searchIconPath}
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                className="flex-1 outline-none font-['Inter',sans-serif] text-black text-[16px] bg-transparent"
                placeholder="Gõ vào tên các nguyên liệu"
                value={include}
                onChange={(e) => setInclude(e.target.value)}
              />
            </div>
          </div>

          {/* Exclude */}
          <div>
            <p className="font-['Inter',sans-serif] text-black text-[18px] mb-2">
              Hiển thị các món không có:
            </p>
            <div className="bg-white border border-black rounded-[80px] flex items-center px-3 py-2.5 gap-2">
              <svg width="18" height="17" fill="none" viewBox="0 0 19 18.25">
                <path
                  d={searchIconPath}
                  stroke="#1E1E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                className="flex-1 outline-none font-['Inter',sans-serif] text-black text-[16px] bg-transparent"
                placeholder="Gõ vào tên các nguyên liệu"
                value={exclude}
                onChange={(e) => setExclude(e.target.value)}
              />
            </div>
          </div>

          {/* Diet */}
          <div className="flex items-center gap-3">
            <p className="font-['Inter',sans-serif] text-black text-[18px]">
              Chọn chế độ ăn
            </p>
            <div className="relative">
              <button
                className="bg-[#BF6A02] rounded-[80px] px-4 py-1.5 flex items-center gap-2 cursor-pointer"
                onClick={() => setShowDietPicker(!showDietPicker)}
              >
                <span className="font-['Inter',sans-serif] text-white text-[16px]">
                  {diet}
                </span>
                <svg width="20" height="16" fill="none" viewBox="0 0 24 24">
                  <path
                    clipRule="evenodd"
                    d={downArrowPath}
                    fill="black"
                    fillRule="evenodd"
                  />
                </svg>
              </button>
              {showDietPicker && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[140px]">
                  {diets.map((d) => (
                    <button
                      key={d}
                      className="w-full px-4 py-2 text-left font-['Inter',sans-serif] text-[16px] cursor-pointer hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
                      style={{ color: d === diet ? "#BF6A02" : "#1A1A1A" }}
                      onClick={() => {
                        setDiet(d);
                        setShowDietPicker(false);
                      }}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search button */}
          <div className="flex justify-center pt-4">
            <button
              className="bg-[#BF6A02] rounded-[80px] px-8 py-2.5 cursor-pointer"
              onClick={onClose}
            >
              <span className="font-['Inter',sans-serif] text-white text-[18px]">
                Tìm kiếm
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [difficulty, setDifficulty] = useState("Dễ");
  const [showDifficultyPicker, setShowDifficultyPicker] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [likedRecipes, setLikedRecipes] = useState<Set<string>>(new Set());

  const showSuggestions = isFocused && searchQuery.length > 0;
  const filteredSuggestions = suggestions.filter((s) =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasSearched = searchQuery.trim().length > 0;

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedRecipes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="px-4 pt-10 pb-0 flex-shrink-0">
        {/* Title row */}
        <div className="flex items-center gap-3 mb-3">
          <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
            <svg width="19" height="16" fill="none" viewBox="0 0 18.75 15.75">
              <path d={backArrow} fill="#1A1A1A" />
            </svg>
          </button>
          <h1
            className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[22px] flex-1 text-center"
            style={{ fontWeight: 500 }}
          >
            Danh sách công thức
          </h1>
          <div className="w-7" />
        </div>

        {/* Search bar */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 flex items-center gap-2 border border-black rounded-[80px] px-3 py-2.5 bg-white">
            <svg width="19" height="18" fill="none" viewBox="0 0 19 18.25">
              <path
                d={searchIconPath}
                stroke="#1E1E1E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              className="flex-1 outline-none font-['Inter',sans-serif] text-black placeholder-gray-400 bg-transparent text-[16px]"
              placeholder="Gõ vào tên các nguyên liệu"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
            />
            {searchQuery && (
              <button
                className="flex-shrink-0 cursor-pointer w-5 h-5 rounded-full bg-black flex items-center justify-center"
                onClick={() => setSearchQuery("")}
              >
                <span className="text-white text-[11px]">✕</span>
              </button>
            )}
          </div>

          {/* Filter icon */}
          <button
            className="cursor-pointer w-9 h-9 flex items-center justify-center border border-gray-300 rounded-full"
            onClick={() => setShowFilter(true)}
          >
            <svg width="18" height="14" fill="none" viewBox="0 0 18 14">
              <line x1="0" y1="2" x2="18" y2="2" stroke="#1E1E1E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="7" x2="18" y2="7" stroke="#1E1E1E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="12" x2="18" y2="12" stroke="#1E1E1E" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="5" cy="2" r="2" fill="white" stroke="#1E1E1E" strokeWidth="1.5" />
              <circle cx="13" cy="7" r="2" fill="white" stroke="#1E1E1E" strokeWidth="1.5" />
              <circle cx="7" cy="12" r="2" fill="white" stroke="#1E1E1E" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        {/* Search suggestions */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="mb-3 bg-white py-1">
            {filteredSuggestions.map((s, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-3 px-2 py-2.5 cursor-pointer hover:bg-gray-50 text-left"
                onClick={() => {
                  setSearchQuery(s);
                  setIsFocused(false);
                }}
              >
                <svg width="16" height="15" fill="none" viewBox="0 0 19 18.25">
                  <path
                    d={searchIconPath}
                    stroke="#999"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="bg-[#F4EADE] rounded-[38px] px-3 py-1">
                  <span
                    className="font-['Inter',sans-serif] text-[#171616] text-[13px]"
                    style={{ fontWeight: 700 }}
                  >
                    {s}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {hasSearched ? (
          <>
            {/* Category pill */}
            <div className="mb-3">
              <div className="inline-block bg-[#BF6A02] rounded-[80px] px-4 py-2">
                <span
                  className="font-['Inter',sans-serif] text-white text-[15px]"
                  style={{ fontWeight: 700 }}
                >
                  Những công thức {searchQuery} phổ biến
                </span>
              </div>
            </div>

            {/* Recipe cards */}
            <div className="space-y-4">
              {extraRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="bg-[rgba(217,217,217,0.6)] rounded-[28px] overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                >
                  <div className="rounded-[24px] overflow-hidden mx-2 mt-2 h-[190px]">
                    <img
                      src={recipe.img}
                      alt={recipe.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 pt-2 pb-3">
                    <h3
                      className="font-['Inter',sans-serif] text-[18px] text-black mb-1"
                      style={{ fontWeight: 700 }}
                    >
                      {recipe.name}
                    </h3>
                    <p
                      className="font-['Inter',sans-serif] text-[16px] text-black mb-2"
                      style={{ fontWeight: 700 }}
                    >
                      {recipe.calories} Calories
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          className="flex items-center gap-1 cursor-pointer"
                          onClick={(e) => toggleLike(recipe.id, e)}
                        >
                          <svg width="22" height="19" fill="none" viewBox="0 0 21.75 18.75">
                            <path
                              d={heartPath}
                              fill={likedRecipes.has(recipe.id) ? "#F58700" : "#1A1A1A"}
                            />
                          </svg>
                          <span className="font-['DM_Sans',sans-serif] text-[12px] text-black" style={{ fontWeight: 500 }}>
                            {recipe.likes + (likedRecipes.has(recipe.id) ? 1 : 0)}
                          </span>
                        </button>
                        <div className="flex items-center gap-1">
                          <svg width="20" height="20" fill="none" viewBox="0 0 19.5 19.5">
                            <path d={messagePath} fill="#1A1A1A" />
                          </svg>
                          <span className="font-['DM_Sans',sans-serif] text-[12px] text-black" style={{ fontWeight: 500 }}>
                            {recipe.comments}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-['Inter',sans-serif] text-[16px] text-black"
                        style={{ fontWeight: 700 }}
                      >
                        {recipe.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-5 pb-2">
              {[1, 2, 3, "...", 67, 68].map((page, idx) => (
                <button
                  key={idx}
                  className="w-8 h-8 rounded-[8px] flex items-center justify-center cursor-pointer"
                  style={{
                    backgroundColor: page === 1 ? "#14AE5C" : "transparent",
                  }}
                >
                  <span
                    className="font-['Inter',sans-serif] text-[14px]"
                    style={{
                      color: page === 1 ? "#F5F5F5" : page === "..." ? "#2D5A27" : "#1E1E1E",
                      fontWeight: page === "..." ? 700 : 400,
                    }}
                  >
                    {page}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Difficulty filter */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="font-['Inter',sans-serif] text-black text-[22px]"
                style={{ fontWeight: 400 }}
              >
                Độ khó
              </span>
              <div className="relative">
                <button
                  className="bg-[#BF6A02] rounded-[80px] px-4 py-1.5 flex items-center gap-2 cursor-pointer"
                  onClick={() => setShowDifficultyPicker(!showDifficultyPicker)}
                >
                  <span className="font-['Inter',sans-serif] text-white text-[18px]">
                    {difficulty}
                  </span>
                  <svg width="20" height="16" fill="none" viewBox="0 0 24 24">
                    <path
                      clipRule="evenodd"
                      d={downArrowPath}
                      fill="black"
                      fillRule="evenodd"
                    />
                  </svg>
                </button>

                {showDifficultyPicker && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 min-w-[120px]">
                    {difficulties.map((d) => (
                      <button
                        key={d}
                        className="w-full px-4 py-2 text-left font-['Inter',sans-serif] text-[16px] cursor-pointer hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
                        style={{ color: d === difficulty ? "#BF6A02" : "#1A1A1A" }}
                        onClick={() => {
                          setDifficulty(d);
                          setShowDifficultyPicker(false);
                        }}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Existing recipes */}
            <div className="space-y-4">
              {recipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="bg-[rgba(217,217,217,0.6)] rounded-[28px] overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                >
                  <div className="rounded-[24px] overflow-hidden mx-2 mt-2 h-[190px]">
                    <img
                      src={recipe.listImage}
                      alt={recipe.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 pt-2 pb-3">
                    <h3
                      className="font-['Inter',sans-serif] text-[18px] text-black mb-1"
                      style={{ fontWeight: 700 }}
                    >
                      {recipe.name}
                    </h3>
                    <p
                      className="font-['Inter',sans-serif] text-[16px] text-black mb-2"
                      style={{ fontWeight: 700 }}
                    >
                      {recipe.calories} Calories
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          className="flex items-center gap-1 cursor-pointer"
                          onClick={(e) => toggleLike(recipe.id, e)}
                        >
                          <svg width="22" height="19" fill="none" viewBox="0 0 21.75 18.75">
                            <path
                              d={heartPath}
                              fill={likedRecipes.has(recipe.id) ? "#F58700" : "#1A1A1A"}
                            />
                          </svg>
                          <span className="font-['DM_Sans',sans-serif] text-[12px] text-black" style={{ fontWeight: 500 }}>
                            {recipe.likes + (likedRecipes.has(recipe.id) ? 1 : 0)}
                          </span>
                        </button>
                        <div className="flex items-center gap-1">
                          <svg width="20" height="20" fill="none" viewBox="0 0 19.5 19.5">
                            <path d={messagePath} fill="#1A1A1A" />
                          </svg>
                          <span className="font-['DM_Sans',sans-serif] text-[12px] text-black" style={{ fontWeight: 500 }}>
                            {recipe.comments}
                          </span>
                        </div>
                      </div>
                      <span
                        className="font-['Inter',sans-serif] text-[16px] text-black"
                        style={{ fontWeight: 700 }}
                      >
                        {recipe.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Filter Modal */}
      {showFilter && <FilterModal onClose={() => setShowFilter(false)} />}

      {/* Bottom Navigation */}
      <BottomNav activeTab="recipes" />
    </div>
  );
}