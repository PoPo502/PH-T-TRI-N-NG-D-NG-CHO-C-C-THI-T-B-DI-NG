import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import imgAvatars from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage35 from "figma:asset/42942a36d73cc9e0c8aba48c45c510a3a1e941db.png";

const backArrowPath =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

type Review = {
  id: string;
  author: string;
  score: number;
  date: string;
  text: string;
  isOwn: boolean;
};

const initialReviews: Review[] = [
  { id: "1", author: "Lê Tiến Dương", score: 5, date: "12/10/2025", text: "Công thức rất tốt", isOwn: true },
  { id: "2", author: "Nguyễn Khắc Trí", score: 4, date: "12/10/2025", text: "Công thức rất tốt", isOwn: false },
  { id: "3", author: "Phạm Minh Tâm", score: 3, date: "12/10/2025", text: "Oke", isOwn: false },
  { id: "4", author: "Phạm Đức Quân", score: 1, date: "12/10/2025", text: "Công thức tệ", isOwn: false },
];

const filterTabs = ["Tất cả", "5", "4", "3", "2", "1"];

// ───────────────────────── Edit review modal ──────────────────────────
function EditReviewModal({
  review,
  onSave,
  onClose,
}: {
  review: Review;
  onSave: (id: string, text: string, score: number) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(review.text);
  const [score, setScore] = useState(review.score);
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onClose}
    >
      {/* Card: 354 × 271 from Figma */}
      <div
        className="bg-white rounded-[24px] px-0 pt-0 pb-0 w-full shadow-lg overflow-hidden"
        style={{ maxWidth: 354, minHeight: 271 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <div className="flex items-center justify-center pt-8 pb-0">
          <p
            className="font-['Inter',sans-serif] text-black text-[15px]"
            style={{ fontWeight: 700 }}
          >
            Chỉnh sửa đánh giá
          </p>
        </div>

        {/* Textarea */}
        <div className="mx-[23px] mt-6 mb-0">
          <div className="bg-[#D9D9D9] rounded-[16px] px-4 py-3" style={{ minHeight: 126 }}>
            <textarea
              className="w-full bg-transparent outline-none font-['Inter',sans-serif] text-[#8E8E93] text-[12px] resize-none placeholder-[#8E8E93]"
              style={{ fontWeight: 700, minHeight: 100 }}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Công thức rất tốt"
            />
          </div>
        </div>

        {/* Điểm + Gửi row */}
        <div className="flex items-center justify-between mx-[23px] mt-6 mb-8">
          {/* Điểm: label + pill */}
          <div className="flex items-center gap-2">
            <span
              className="font-['Inter',sans-serif] text-black text-[12px]"
              style={{ fontWeight: 700 }}
            >
              Điểm:
            </span>
            {/* Pill with score + chevron image */}
            <div className="relative">
              <button
                className="bg-[#D9D9D9] rounded-[16px] flex items-center gap-1 px-2 py-0.5 cursor-pointer"
                style={{ height: 16 }}
                onClick={() => setOpen(!open)}
              >
                <span
                  className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
                  style={{ fontWeight: 700, lineHeight: 1 }}
                >
                  {score}
                </span>
                <img src={imgImage35} alt="v" className="w-[11px] h-[11px] object-contain" />
              </button>
              {open && (
                <div className="absolute top-full mt-1 left-0 bg-white border border-gray-200 rounded-lg shadow-md z-10">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      className="block w-full text-left px-3 py-1 font-['Inter',sans-serif] text-black text-[12px] hover:bg-gray-50 cursor-pointer"
                      onClick={() => { setScore(n); setOpen(false); }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Gửi button */}
          <button
            className="bg-[#0040FF] rounded-[16px] px-[22px] py-[5px] cursor-pointer hover:bg-[#0030d0] transition-colors"
            onClick={() => { onSave(review.id, text, score); onClose(); }}
          >
            <span
              className="font-['DM_Sans',sans-serif] text-white text-[12px]"
              style={{ fontWeight: 500 }}
            >
              Gửi
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────── Delete confirm modal ────────────────────
function DeleteModal({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-[16px] px-6 pt-6 pb-8 w-full shadow-lg"
        style={{ maxWidth: 354 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <p
          className="font-['Inter',sans-serif] text-black text-[15px] text-center mb-6"
          style={{ fontWeight: 700 }}
        >
          Xác nhận xóa đánh giá
        </p>

        {/* Buttons row */}
        <div className="flex items-center justify-center gap-[100px]">
          <button
            className="bg-[#14AE5C] rounded-[16px] px-6 py-[5px] cursor-pointer hover:bg-[#0e9950] transition-colors"
            onClick={onConfirm}
          >
            <span
              className="font-['DM_Sans',sans-serif] text-white text-[12px]"
              style={{ fontWeight: 500 }}
            >
              Đồng ý
            </span>
          </button>
          <button
            className="bg-[#FF383C] rounded-[16px] px-6 py-[5px] cursor-pointer hover:bg-[#e02020] transition-colors"
            onClick={onCancel}
          >
            <span
              className="font-['DM_Sans',sans-serif] text-white text-[12px]"
              style={{ fontWeight: 500 }}
            >
              Thoát
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────── Score display (stars) ────────────────────
function ScoreStars({ score }: { score: number }) {
  return (
    <span className="text-[12px] text-yellow-500">
      {"★".repeat(score)}{"☆".repeat(5 - score)}
    </span>
  );
}

// ─────────────────────────── Main page ───────────────────────────────
export default function ReviewPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [filter, setFilter] = useState("Tất cả");
  const [reviewText, setReviewText] = useState("");
  const [reviewScore, setReviewScore] = useState(5);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [scoreOpen, setScoreOpen] = useState(false);

  const filtered =
    filter === "Tất cả"
      ? reviews
      : reviews.filter((r) => r.score === Number(filter));

  const handleSubmitReview = () => {
    if (!reviewText.trim()) return;
    setReviews((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        author: "Lê Tiến Dương",
        score: reviewScore,
        date: new Date().toLocaleDateString("vi-VN"),
        text: reviewText.trim(),
        isOwn: true,
      },
    ]);
    setReviewText("");
  };

  const handleEditSave = (id: string, text: string, score: number) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, text, score } : r))
    );
  };

  const handleDelete = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    setDeletingId(null);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-10 pb-3 flex items-center gap-3">
        <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
          <svg width="19" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
            <path d={backArrowPath} fill="#1A1A1A" />
          </svg>
        </button>
        <h1
          className="font-['Inter',sans-serif] text-black text-[20px]"
          style={{ fontWeight: 700 }}
        >
          Đánh giá & Góp ý
        </h1>
      </div>

      {/* Filter tabs */}
      <div className="flex-shrink-0 flex items-center gap-2 px-5 pb-3 overflow-x-auto">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            className="rounded-[16px] px-3 py-1 flex-shrink-0 cursor-pointer transition-colors"
            style={{ backgroundColor: filter === tab ? "#1A1A1A" : "#D9D9D9" }}
            onClick={() => setFilter(tab)}
          >
            <span
              className="font-['Inter',sans-serif] text-[12px]"
              style={{ fontWeight: 700, color: filter === tab ? "white" : "#8E8E93" }}
            >
              {tab}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* Review list */}
        <div className="space-y-4 mb-5">
          {filtered.map((review) => (
            <div key={review.id} className="flex items-start gap-3">
              <img
                src={imgAvatars}
                alt={review.author}
                className="w-[44px] h-[44px] object-cover rounded-full flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <p
                    className="font-['Inter',sans-serif] text-black text-[12px]"
                    style={{ fontWeight: 700 }}
                  >
                    {review.author}
                  </p>
                  <ScoreStars score={review.score} />
                  <p
                    className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
                    style={{ fontWeight: 700 }}
                  >
                    {review.date}
                  </p>
                </div>
                <p
                  className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px] mb-1"
                  style={{ fontWeight: 700 }}
                >
                  {review.text}
                </p>
                {review.isOwn && (
                  <div className="flex items-center gap-4">
                    <button
                      className="cursor-pointer"
                      onClick={() => setEditingReview(review)}
                    >
                      <span
                        className="font-['Inter',sans-serif] text-black text-[10px]"
                        style={{ fontWeight: 700 }}
                      >
                        Chỉnh sửa
                      </span>
                    </button>
                    <button
                      className="cursor-pointer"
                      onClick={() => setDeletingId(review.id)}
                    >
                      <span
                        className="font-['Inter',sans-serif] text-[#FF383C] text-[10px]"
                        style={{ fontWeight: 700 }}
                      >
                        Xóa
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Write review section */}
        <div className="bg-[#F5F5F5] rounded-[16px] p-4">
          <p
            className="font-['Inter',sans-serif] text-black text-[12px] mb-3"
            style={{ fontWeight: 700 }}
          >
            Viết đánh giá của bạn:
          </p>
          {/* Textarea */}
          <div className="bg-[#D9D9D9] rounded-[16px] px-4 py-3 mb-4" style={{ minHeight: 126 }}>
            <textarea
              className="w-full bg-transparent outline-none font-['Inter',sans-serif] text-[#8E8E93] text-[12px] resize-none placeholder-[#8E8E93]"
              style={{ fontWeight: 700, minHeight: 100 }}
              placeholder="Công thức rất tốt"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />
          </div>

          {/* Điểm + Gửi */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="font-['Inter',sans-serif] text-black text-[12px]"
                style={{ fontWeight: 700 }}
              >
                Điểm:
              </span>
              <div className="relative">
                <button
                  className="bg-[#D9D9D9] rounded-[16px] flex items-center gap-1 px-2 py-0.5 cursor-pointer"
                  style={{ height: 16 }}
                  onClick={() => setScoreOpen(!scoreOpen)}
                >
                  <span
                    className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
                    style={{ fontWeight: 700, lineHeight: 1 }}
                  >
                    {reviewScore}
                  </span>
                  <img src={imgImage35} alt="v" className="w-[11px] h-[11px] object-contain" />
                </button>
                {scoreOpen && (
                  <div className="absolute bottom-full mb-1 left-0 bg-white border border-gray-200 rounded-lg shadow-md z-10">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        className="block w-full text-left px-3 py-1 font-['Inter',sans-serif] text-black text-[12px] hover:bg-gray-50 cursor-pointer"
                        onClick={() => { setReviewScore(n); setScoreOpen(false); }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              className="bg-[#0040FF] rounded-[16px] px-[22px] py-[5px] cursor-pointer hover:bg-[#0030d0] transition-colors"
              onClick={handleSubmitReview}
            >
              <span
                className="font-['DM_Sans',sans-serif] text-white text-[12px]"
                style={{ fontWeight: 500 }}
              >
                Gửi
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Edit modal */}
      {editingReview && (
        <EditReviewModal
          review={editingReview}
          onSave={handleEditSave}
          onClose={() => setEditingReview(null)}
        />
      )}

      {/* Delete confirm modal */}
      {deletingId && (
        <DeleteModal
          onConfirm={() => handleDelete(deletingId)}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </div>
  );
}
