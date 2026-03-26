import { useState } from "react";
import { useNavigate } from "react-router";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage16 from "figma:asset/fefa4bb44343dd660b3e03e1398e442f5d1e7e8b.png";
import imgImage17 from "figma:asset/8ea45f361ce4635d09e79bdcb8e98280e09347af.png";
import { BottomNav } from "../components/BottomNav";
import { AndroidStatusBar } from "../components/AndroidStatusBar";

const R = "'Roboto', sans-serif";
const teal = "#2AD2C1";

const heartPath =
  "M15.5625 0C13.6791 0 12.0075 0.743438 10.875 2.02125C9.7425 0.743438 8.07094 0 6.1875 0C4.54708 0.00198478 2.97442 0.654518 1.81447 1.81447C0.654518 2.97442 0.00198478 4.54708 0 6.1875C0 12.9694 9.91969 18.3881 10.3416 18.6159C10.5055 18.7042 10.6888 18.7504 10.875 18.7504C11.0612 18.7504 11.2445 18.7042 11.4084 18.6159C11.8303 18.3881 21.75 12.9694 21.75 6.1875C21.748 4.54708 21.0955 2.97442 19.9355 1.81447C18.7756 0.654518 17.2029 0.00198478 15.5625 0Z";

const messagePath =
  "M13.5 8.25C13.5 8.54837 13.3815 8.83452 13.1705 9.0455C12.9595 9.25647 12.6734 9.375 12.375 9.375H6.375C6.07663 9.375 5.79048 9.25647 5.5795 9.0455C5.36853 8.83452 5.25 8.54837 5.25 8.25C5.25 7.95163 5.36853 7.66548 5.5795 7.4545C5.79048 7.24353 6.07663 7.125 6.375 7.125H12.375C12.6734 7.125 12.9595 7.24353 13.1705 7.4545C13.3815 7.66548 13.5 7.95163 13.5 8.25ZM12.375 10.875H6.375C6.07663 10.875 5.79048 10.9935 5.5795 11.2045C5.36853 11.4155 5.25 11.7016 5.25 12C5.25 12.2984 5.36853 12.5845 5.5795 12.7955C5.79048 13.0065 6.07663 13.125 6.375 13.125H12.375C12.6734 13.125 12.9595 13.0065 13.1705 12.7955C13.3815 12.5845 13.5 12.2984 13.5 12C13.5 11.7016 13.3815 11.4155 13.1705 11.2045C12.9595 10.9935 12.6734 10.875 12.375 10.875ZM19.5 9.75C19.4973 12.335 18.4692 14.8134 16.6413 16.6413C14.8134 18.4692 12.335 19.4973 9.75 19.5H1.84406C1.35514 19.4995 0.886383 19.3051 0.540661 18.9593C0.19494 18.6136 0.000496369 18.1449 0 17.6559V9.75C0 7.16414 1.02723 4.68419 2.85571 2.85571C4.68419 1.02723 7.16414 0 9.75 0C12.3359 0 14.8158 1.02723 16.6443 2.85571C18.4728 4.68419 19.5 7.16414 19.5 9.75ZM17.25 9.75C17.25 7.76088 16.4598 5.85322 15.0533 4.4467C13.6468 3.04018 11.7391 2.25 9.75 2.25C7.76088 2.25 5.85322 3.04018 4.4467 4.4467C3.04018 5.85322 2.25 7.76088 2.25 9.75V17.25H9.75C11.7384 17.2478 13.6448 16.4569 15.0508 15.0508C16.4569 13.6448 17.2478 11.7384 17.25 9.75Z";

type Post = {
  id: string;
  author: string;
  timeAgo: string;
  content: string;
  img: string;
  likes: number;
  comments: number;
  liked: boolean;
};

const initialPosts: Post[] = [
  {
    id: "1",
    author: "Lê Tiến Dương",
    timeAgo: "1 ngày trước",
    content: "Em xin bí quyết nướng thịt ạ!",
    img: imgImage16,
    likes: 200,
    comments: 20,
    liked: false,
  },
  {
    id: "2",
    author: "Nguyễn Khắc Trí",
    timeAgo: "2 ngày trước",
    content: "Chia sẻ bí quyết làm gỏi.",
    img: imgImage17,
    likes: 200,
    comments: 20,
    liked: false,
  },
  {
    id: "3",
    author: "Phạm Đức Quân",
    timeAgo: "2 ngày trước",
    content: "OK",
    img: imgImage17,
    likes: 200,
    comments: 20,
    liked: false,
  },
];

export default function CommunityPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "#FFFBFE", fontFamily: R }}>
      {/* MD3 Top App Bar */}
      <div style={{ backgroundColor: teal, borderRadius: "0 0 28px 28px" }}>
        <AndroidStatusBar dark />
        <div style={{ height: 56, display: "flex", alignItems: "center", paddingLeft: 8, paddingRight: 8 }}>
          <button onClick={() => navigate(-1)} style={{ width: 48, height: 48, borderRadius: 24, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="white"/></svg>
          </button>
          <span style={{ fontFamily: R, fontSize: 22, fontWeight: 400, color: "white", flex: 1 }}>Cộng đồng</span>
          <button onClick={() => navigate("/community/new-post")} style={{ width: 48, height: 48, borderRadius: 24, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 5V19M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* Post list */}
      <div className="flex-1 overflow-y-auto" style={{ padding: "16px 16px 8px", display: "flex", flexDirection: "column", gap: 12 }}>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer", backgroundColor: "rgba(217,217,217,0.6)" }}
            onClick={() => navigate(`/community/post/${post.id}`)}
          >
            {/* Post header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 12px 8px" }}>
              <img src={img3DAvatars24} alt={post.author} style={{ width: 44, height: 35, objectFit: "cover", borderRadius: "50%", flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: R, fontSize: 13, fontWeight: 500, color: "#1C1B1F", margin: 0 }}>{post.author}</p>
                <p style={{ fontFamily: R, fontSize: 11, fontWeight: 400, color: "rgba(28,27,31,0.5)", margin: "2px 0 0" }}>{post.timeAgo}</p>
              </div>
            </div>
            <p style={{ fontFamily: R, fontSize: 13, fontWeight: 400, color: "#1C1B1F", padding: "0 12px 8px" }}>{post.content}</p>
            <div style={{ margin: "0 12px 12px", borderRadius: 8, overflow: "hidden", height: 180 }}>
              <img src={post.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 12px 12px" }}>
              <button style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); toggleLike(post.id); }}>
                <svg width="22" height="19" fill="none" viewBox="0 0 21.75 18.7504"><path d={heartPath} fill={post.liked ? "#FF383C" : "#1C1B1F"} /></svg>
                <span style={{ fontFamily: R, fontSize: 12, fontWeight: 400, color: "#1C1B1F" }}>{post.likes}</span>
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <svg width="22" height="22" fill="none" viewBox="0 0 19.5 19.5"><path d={messagePath} fill="#1C1B1F" /></svg>
                <span style={{ fontFamily: R, fontSize: 12, fontWeight: 400, color: "#1C1B1F" }}>{post.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav activeTab="recipes" />
    </div>
  );
}