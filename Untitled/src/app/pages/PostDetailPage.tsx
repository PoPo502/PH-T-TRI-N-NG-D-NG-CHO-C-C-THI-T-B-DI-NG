import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage16 from "figma:asset/fefa4bb44343dd660b3e03e1398e442f5d1e7e8b.png";

const backArrowPath =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const heartPath =
  "M15.5625 0C13.6791 0 12.0075 0.743438 10.875 2.02125C9.7425 0.743438 8.07094 0 6.1875 0C4.54708 0.00198478 2.97442 0.654518 1.81447 1.81447C0.654518 2.97442 0.00198478 4.54708 0 6.1875C0 12.9694 9.91969 18.3881 10.3416 18.6159C10.5055 18.7042 10.6888 18.7504 10.875 18.7504C11.0612 18.7504 11.2445 18.7042 11.4084 18.6159C11.8303 18.3881 21.75 12.9694 21.75 6.1875C21.748 4.54708 21.0955 2.97442 19.9355 1.81447C18.7756 0.654518 17.2029 0.00198478 15.5625 0ZM15.0478 13.3463C13.7421 14.4542 12.3464 15.4514 10.875 16.3275C9.40364 15.4514 8.00787 14.4542 6.70219 13.3463C4.67062 11.6034 2.25 8.94563 2.25 6.1875C2.25 5.14321 2.66484 4.14169 3.40327 3.40327C4.14169 2.66484 5.14321 2.25 6.1875 2.25C7.85625 2.25 9.25312 3.13125 9.83344 4.55063C9.9179 4.75754 10.0621 4.93461 10.2476 5.05925C10.4331 5.18389 10.6515 5.25045 10.875 5.25045C11.0985 5.25045 11.3169 5.18389 11.5024 5.05925C11.6879 4.93461 11.8321 4.75754 11.9166 4.55063C12.4969 3.13125 13.8938 2.25 15.5625 2.25C16.6068 2.25 17.6083 2.66484 18.3467 3.40327C19.0852 4.14169 19.5 5.14321 19.5 6.1875C19.5 8.94563 17.0794 11.6034 15.0478 13.3463Z";

const messagePath =
  "M13.5 8.25C13.5 8.54837 13.3815 8.83452 13.1705 9.0455C12.9595 9.25647 12.6734 9.375 12.375 9.375H6.375C6.07663 9.375 5.79048 9.25647 5.5795 9.0455C5.36853 8.83452 5.25 8.54837 5.25 8.25C5.25 7.95163 5.36853 7.66548 5.5795 7.4545C5.79048 7.24353 6.07663 7.125 6.375 7.125H12.375C12.6734 7.125 12.9595 7.24353 13.1705 7.4545C13.3815 7.66548 13.5 7.95163 13.5 8.25ZM12.375 10.875H6.375C6.07663 10.875 5.79048 10.9935 5.5795 11.2045C5.36853 11.4155 5.25 11.7016 5.25 12C5.25 12.2984 5.36853 12.5845 5.5795 12.7955C5.79048 13.0065 6.07663 13.125 6.375 13.125H12.375C12.6734 13.125 12.9595 13.0065 13.1705 12.7955C13.3815 12.5845 13.5 12.2984 13.5 12C13.5 11.7016 13.3815 11.4155 13.1705 11.2045C12.9595 10.9935 12.6734 10.875 12.375 10.875ZM19.5 9.75C19.4973 12.335 18.4692 14.8134 16.6413 16.6413C14.8134 18.4692 12.335 19.4973 9.75 19.5H1.84406C1.35514 19.4995 0.886383 19.3051 0.540661 18.9593C0.19494 18.6136 0.000496369 18.1449 0 17.6559V9.75C0 7.16414 1.02723 4.68419 2.85571 2.85571C4.68419 1.02723 7.16414 0 9.75 0C12.3359 0 14.8158 1.02723 16.6443 2.85571C18.4728 4.68419 19.5 7.16414 19.5 9.75ZM17.25 9.75C17.25 7.76088 16.4598 5.85322 15.0533 4.4467C13.6468 3.04018 11.7391 2.25 9.75 2.25C7.76088 2.25 5.85322 3.04018 4.4467 4.4467C3.04018 5.85322 2.25 7.76088 2.25 9.75V17.25H9.75C11.7384 17.2478 13.6448 16.4569 15.0508 15.0508C16.4569 13.6448 17.2478 11.7384 17.25 9.75Z";

type Comment = {
  id: string;
  author: string;
  date: string;
  text: string;
  isOwn: boolean;
};

// Edit comment modal
function EditCommentModal({
  value,
  onSave,
  onClose,
}: {
  value: string;
  onSave: (text: string) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(value);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[16px] px-5 pt-5 pb-6 w-full max-w-[354px] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className="font-['Inter',sans-serif] text-black text-[15px] text-center mb-4"
          style={{ fontWeight: 700 }}
        >
          Chỉnh sửa bình luận
        </p>
        <div className="bg-[#D9D9D9] rounded-[16px] px-4 py-3 mb-4">
          <input
            className="w-full bg-transparent outline-none font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
            style={{ fontWeight: 700 }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="flex justify-end">
          <button
            className="bg-[#0040FF] rounded-[16px] px-5 py-1.5 cursor-pointer"
            onClick={() => { onSave(text); onClose(); }}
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

export default function PostDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(200);
  const [newComment, setNewComment] = useState("");
  const [editingComment, setEditingComment] = useState<Comment | null>(null);
  const [comments, setComments] = useState<Comment[]>([
    { id: "1", author: "Nguyễn Khắc Trí", date: "12/10/2025", text: "OK em", isOwn: true },
    { id: "2", author: "Nguyễn Khắc Trí", date: "12/10/2025", text: "Chưa tày đâu", isOwn: true },
  ]);

  const handleSendComment = () => {
    if (!newComment.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        author: "Lê Tiến Dương",
        date: new Date().toLocaleDateString("vi-VN"),
        text: newComment.trim(),
        isOwn: true,
      },
    ]);
    setNewComment("");
  };

  const handleDeleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const handleEditSave = (commentId: string, newText: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, text: newText } : c))
    );
  };

  const toggleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-10 pb-3 flex items-center gap-3">
        <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
          <svg width="19" height="16" fill="none" viewBox="0 0 18.75 15.75">
            <path d={backArrowPath} fill="#1A1A1A" />
          </svg>
        </button>
        <h1
          className="font-['Inter',sans-serif] text-black text-[20px]"
          style={{ fontWeight: 700 }}
        >
          Chi tiết bài viết
        </h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Post card */}
        <div
          className="rounded-[16px] overflow-hidden mb-4"
          style={{ backgroundColor: "rgba(217,217,217,0.6)" }}
        >
          <div className="flex items-center gap-3 px-3 pt-3 pb-2">
            <img
              src={img3DAvatars24}
              alt="Lê Tiến Dương"
              className="w-[44px] h-[35px] object-cover rounded-full flex-shrink-0"
            />
            <div>
              <p
                className="font-['Inter',sans-serif] text-black text-[12px]"
                style={{ fontWeight: 700 }}
              >
                Lê Tiến Dương
              </p>
              <p
                className="font-['Inter',sans-serif] text-black/50 text-[10px]"
                style={{ fontWeight: 700 }}
              >
                1 ngày trước
              </p>
            </div>
          </div>
          <p
            className="font-['Inter',sans-serif] text-black text-[12px] px-3 pb-2"
            style={{ fontWeight: 700 }}
          >
            Em xin bí quyết nướng thịt ạ!
          </p>
          <div className="mx-3 mb-3 rounded-[4px] overflow-hidden h-[180px]">
            <img
              src={imgImage16}
              alt="post"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-4 px-3 pb-3">
            <button
              className="flex items-center gap-1.5 cursor-pointer"
              onClick={toggleLike}
            >
              <svg width="22" height="19" fill="none" viewBox="0 0 21.75 18.75">
                <path d={heartPath} fill={liked ? "#FF383C" : "#1A1A1A"} />
              </svg>
              <span
                className="font-['DM_Sans',sans-serif] text-black text-[12px]"
                style={{ fontWeight: 500 }}
              >
                {likes}
              </span>
            </button>
            <div className="flex items-center gap-1.5">
              <svg width="20" height="20" fill="none" viewBox="0 0 19.5 19.5">
                <path d={messagePath} fill="#1A1A1A" />
              </svg>
              <span
                className="font-['DM_Sans',sans-serif] text-black text-[12px]"
                style={{ fontWeight: 500 }}
              >
                {comments.length}
              </span>
            </div>
          </div>
        </div>

        {/* Comments */}
        <div className="space-y-3">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-[#F5F5F5] rounded-[16px] px-4 py-3"
            >
              <div className="flex items-center gap-2 mb-1">
                <img
                  src={img3DAvatars24}
                  alt={comment.author}
                  className="w-9 h-9 object-cover rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p
                      className="font-['Inter',sans-serif] text-black text-[12px]"
                      style={{ fontWeight: 700 }}
                    >
                      {comment.author}
                    </p>
                    <p
                      className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
                      style={{ fontWeight: 700 }}
                    >
                      {comment.date}
                    </p>
                  </div>
                  <p
                    className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]"
                    style={{ fontWeight: 700 }}
                  >
                    {comment.text}
                  </p>
                </div>
              </div>
              {comment.isOwn && (
                <div className="flex items-center gap-4 pl-11">
                  <button
                    className="cursor-pointer"
                    onClick={() => setEditingComment(comment)}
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
                    onClick={() => handleDeleteComment(comment.id)}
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
          ))}
        </div>
      </div>

      {/* Comment input bar */}
      <div className="flex-shrink-0 px-4 py-3 flex items-center gap-3 border-t border-gray-100">
        <img
          src={img3DAvatars24}
          alt="me"
          className="w-10 h-10 object-cover rounded-full flex-shrink-0"
        />
        <div className="flex-1 bg-[#D9D9D9] rounded-[16px] px-4 py-2.5">
          <input
            className="w-full bg-transparent outline-none font-['Inter',sans-serif] text-[#8E8E93] text-[12px] placeholder-[#8E8E93]"
            style={{ fontWeight: 700 }}
            placeholder="Viết bình luận..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendComment()}
          />
        </div>
        <button
          className="bg-[#0040FF] rounded-[16px] px-4 py-2 cursor-pointer"
          onClick={handleSendComment}
        >
          <span
            className="font-['DM_Sans',sans-serif] text-white text-[12px]"
            style={{ fontWeight: 500 }}
          >
            Gửi
          </span>
        </button>
      </div>

      {/* Edit modal */}
      {editingComment && (
        <EditCommentModal
          value={editingComment.text}
          onSave={(text) => handleEditSave(editingComment.id, text)}
          onClose={() => setEditingComment(null)}
        />
      )}
    </div>
  );
}
