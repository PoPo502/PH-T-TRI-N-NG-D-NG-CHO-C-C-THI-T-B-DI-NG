import { useState } from "react";
import { useNavigate } from "react-router";
import imgImage9 from "figma:asset/fac8917e1d97e8de5454d90fd834f0fda09e7f8d.png";
import imgImage24 from "figma:asset/631569a4ba7cf06629e8a1d8a3f1a23c37ccfa99.png";
import { BottomNav } from "../components/BottomNav";

const backArrowPath =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

type SavedItem = {
  id: string;
  name: string;
};

const initialItems: SavedItem[] = [
  { id: "1", name: "Món ăn 1" },
  { id: "2", name: "Món ăn 2" },
  { id: "3", name: "Món ăn 3" },
  { id: "4", name: "Món ăn 4" },
];

// Delete confirm modal
function DeleteModal({
  name,
  onConfirm,
  onCancel,
}: {
  name: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-[16px] px-6 py-5 mx-6 w-full max-w-[340px] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className="font-['Inter',sans-serif] text-black text-[15px] text-center mb-5"
          style={{ fontWeight: 700 }}
        >
          Xác nhận xóa công thức
        </p>
        <div className="flex items-center justify-center gap-8">
          <button
            className="bg-[#14AE5C] rounded-[16px] px-6 py-1.5 cursor-pointer hover:bg-[#0e9950] transition-colors"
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
            className="bg-[#FF383C] rounded-[16px] px-6 py-1.5 cursor-pointer hover:bg-[#e02020] transition-colors"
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

// Share modal
function ShareModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center pb-8 px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] px-6 pt-5 pb-6 w-full max-w-[360px] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className="font-['Inter',sans-serif] text-black text-[15px] text-center mb-5"
          style={{ fontWeight: 700 }}
        >
          Chia sẻ công thức
        </p>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-10 mb-6">
          {[
            { src: "figma:asset/de6d6e3c1654216f90e733869293850fdd2a46f9.png", label: "Facebook" },
            { src: "figma:asset/7d7adb662a78ba1eaca856223407401cc3fa6c80.png", label: "Messenger" },
            { src: "figma:asset/e3a82295b301c547b261eb888965eaef8d7e257f.png", label: "Gmail" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <img src={item.src} alt={item.label} className="w-[54px] h-[54px] object-cover rounded-full" />
              <span
                className="font-['Inter',sans-serif] text-[#E0E0E0] text-[10px]"
                style={{ fontWeight: 700 }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Copy link */}
        <div
          className="flex items-center justify-between bg-[#F5F5F5] rounded-[16px] px-4 py-3 mb-4 cursor-pointer"
          onClick={handleCopy}
        >
          <span
            className="font-['Inter',sans-serif] text-[#D9D9D9] text-[15px] flex-1"
            style={{ fontWeight: 700 }}
          >
            {copied ? "Đã sao chép!" : "Sao chép link công thức"}
          </span>
          {/* copy icon */}
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path
              d="M20 9H11C9.9 9 9 9.9 9 11V20C9 21.1 9.9 22 11 22H20C21.1 22 22 21.1 22 20V11C22 9.9 21.1 9 20 9Z"
              stroke="#888"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 15H4C3.46957 15 2.96086 14.7893 2.58579 14.4142C2.21071 14.0391 2 13.5304 2 13V4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H13C13.5304 2 14.0391 2.21071 14.4142 2.58579C14.7893 2.96086 15 3.46957 15 4V5"
              stroke="#888"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Close button */}
        <button
          className="w-full bg-[#F5F5F5] rounded-[16px] py-4 cursor-pointer hover:bg-gray-200 transition-colors"
          onClick={onClose}
        >
          <span
            className="font-['Inter',sans-serif] text-black text-[15px]"
            style={{ fontWeight: 700 }}
          >
            Thoát
          </span>
        </button>
      </div>
    </div>
  );
}

export default function FavoritesPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<SavedItem[]>(initialItems);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showShare, setShowShare] = useState(false);
  const [searchText, setSearchText] = useState("");

  const confirmDelete = () => {
    if (deleteTarget) {
      setItems((prev) => prev.filter((item) => item.id !== deleteTarget));
      setDeleteTarget(null);
    }
  };

  const filtered = items.filter((item) =>
    !searchText || item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-10 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
              <svg width="19" height="16" fill="none" viewBox="0 0 18.75 15.75">
                <path d={backArrowPath} fill="#1A1A1A" />
              </svg>
            </button>
            <h1
              className="font-['Inter',sans-serif] text-black text-[20px]"
              style={{ fontWeight: 700 }}
            >
              Công thức đã lưu
            </h1>
          </div>

          {/* Search pill */}
          <div className="bg-[#F5F5F5] rounded-[16px] px-3 py-1.5 flex items-center gap-1 min-w-[110px]">
            <input
              className="outline-none bg-transparent font-['Inter',sans-serif] text-[#D9D9D9] text-[10px] w-full placeholder-[#D9D9D9]"
              placeholder="Tìm theo tên..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-black/20 mx-4 mb-3 flex-shrink-0" />

      {/* Recipe list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center h-40">
            <p className="font-['Inter',sans-serif] text-gray-400 text-[16px]">
              Chưa có công thức nào được lưu
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="flex rounded-[4px] overflow-hidden cursor-pointer"
              style={{ backgroundColor: "#D9D9D9", height: 111 }}
              onClick={() => navigate(`/recipe/${item.id}`)}
            >
              {/* Food image */}
              <div className="w-[142px] h-full flex-shrink-0">
                <img
                  src={imgImage9}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name */}
              <div className="flex-1 flex items-center px-4">
                <p
                  className="font-['Inter',sans-serif] text-black text-[20px]"
                  style={{ fontWeight: 700 }}
                >
                  {item.name}
                </p>
              </div>

              {/* Delete button - red */}
              <button
                className="bg-[#FF383C] w-[45px] flex-shrink-0 flex items-center justify-center cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteTarget(item.id);
                }}
              >
                <img
                  src={imgImage24}
                  alt="delete"
                  className="w-9 h-9 object-contain"
                />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <DeleteModal
          name={items.find((i) => i.id === deleteTarget)?.name || ""}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Share modal */}
      {showShare && <ShareModal onClose={() => setShowShare(false)} />}

      {/* Bottom Navigation */}
      <BottomNav activeTab="favorites" />
    </div>
  );
}
