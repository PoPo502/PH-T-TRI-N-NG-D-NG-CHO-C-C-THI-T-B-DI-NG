import { useNavigate } from "react-router";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage39 from "figma:asset/f12f70c5a4e4b33a0efe42771912af686db1e4a7.png";
import imgImage40 from "figma:asset/e69b9182cc2a42049ed7adfa6a4a5c4411f8e434.png";

const backArrowPath =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const settingsIconPath =
  "M10.8721 5.24999C9.90789 5.24999 8.96536 5.53591 8.16367 6.07158C7.36198 6.60725 6.73714 7.36862 6.36817 8.25941C5.99919 9.1502 5.90265 10.1304 6.09075 11.0761C6.27885 12.0217 6.74315 12.8904 7.42493 13.5721C8.10671 14.2539 8.97535 14.7182 9.92101 14.9063C10.8667 15.0944 11.8469 14.9979 12.7377 14.6289C13.6284 14.2599 14.3898 13.6351 14.9255 12.8334C15.4612 12.0317 15.7471 11.0892 15.7471 10.125C15.7456 8.83252 15.2315 7.59341 14.3176 6.67949C13.4037 5.76557 12.1646 5.25148 10.8721 5.24999ZM10.8721 12.75C10.3529 12.75 9.84538 12.596 9.41371 12.3076C8.98203 12.0192 8.64557 11.6092 8.44689 11.1295C8.24821 10.6499 8.19623 10.1221 8.29752 9.61288C8.3988 9.10368 8.64881 8.63595 9.01592 8.26884C9.38304 7.90172 9.85076 7.65172 10.36 7.55043C10.8692 7.44914 11.397 7.50113 11.8766 7.69981C12.3563 7.89849 12.7662 8.23494 13.0547 8.66662C13.3431 9.0983 13.4971 9.60582 13.4971 10.125C13.4971 10.8212 13.2205 11.4889 12.7282 11.9811C12.236 12.4734 11.5683 12.75 10.8721 12.75ZM21.5465 8.1028C21.5147 7.94434 21.4492 7.79458 21.3544 7.6637C21.2596 7.53283 21.1378 7.42391 20.9971 7.34437L18.3918 5.85843L18.3815 2.92312C18.3809 2.76026 18.345 2.59946 18.2762 2.45184C18.2074 2.30422 18.1074 2.1733 17.983 2.06812C16.9331 1.17981 15.7242 0.498712 14.4205 0.0609289C14.2718 0.0107639 14.1142 -0.00772805 13.9579 0.00664168C13.8016 0.0210114 13.6501 0.067925 13.513 0.144367L10.8721 1.61905L8.23114 0.143429C8.09389 0.0665671 7.94204 0.0193449 7.7854 0.00481152C7.62876 -0.00972186 7.47082 0.00875655 7.32176 0.0590538C6.01766 0.498657 4.80879 1.18167 3.75926 2.07187C3.63533 2.17693 3.53563 2.30759 3.46701 2.45486C3.39839 2.60213 3.36249 2.76252 3.36176 2.92499L3.34864 5.86312L0.747077 7.3453C0.606368 7.42515 0.484535 7.5344 0.389889 7.66561C0.295243 7.79682 0.23001 7.9469 0.19864 8.10562C-0.0662132 9.43979 -0.0662132 10.813 0.19864 12.1472C0.230258 12.3056 0.295606 12.4553 0.390241 12.5861C0.484876 12.717 0.606579 12.826 0.747077 12.9056L3.3552 14.3916L3.36551 17.3269C3.36608 17.4897 3.402 17.6505 3.47079 17.7981C3.53959 17.9458 3.63961 18.0767 3.76395 18.1819C4.81385 19.0702 6.02272 19.7513 7.32645 20.1891C7.47517 20.2392 7.63274 20.2577 7.78903 20.2433C7.94532 20.229 8.09688 20.1821 8.23395 20.1056L10.8721 18.6309L13.5102 20.1066C13.6475 20.1834 13.7993 20.2306 13.9559 20.2452C14.1126 20.2597 14.2705 20.2412 14.4196 20.1909C15.7237 19.7513 16.9326 19.0683 17.9821 18.1781C18.106 18.0731 18.2057 17.9424 18.2743 17.7951C18.3429 17.6478 18.3789 17.4875 18.3796 17.325L18.3927 14.3869L20.9999 12.9047C21.1406 12.8248 21.2624 12.7156 21.3571 12.5844C21.4517 12.4532 21.517 12.3031 21.5483 12.1444C21.8126 10.8101 21.8119 9.43685 21.5465 8.1028Z";

const tealWavePath =
  "M0 0H402V126.504C402 126.504 325.796 134.37 274 126.504C222.204 118.638 192.655 83.4692 138.5 83.1102C83.1996 82.7436 0 126.504 0 126.504V0Z";

export default function ProfilePage() {
  const navigate = useNavigate();

  const stats = [
    { count: 0, label: "Đã lưu" },
    { count: 0, label: "Đánh giá" },
    { count: 0, label: "Bình luận" },
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      {/* Teal wave header with back + settings */}
      <div className="relative flex-shrink-0" style={{ height: 130 }}>
        <svg
          className="absolute block w-full h-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 402 130"
        >
          <path d={tealWavePath} fill="#2AD2C1" />
        </svg>
        {/* Back arrow */}
        <button
          className="absolute left-[13px] top-[94px] cursor-pointer p-1"
          onClick={() => navigate(-1)}
        >
          <svg width="19" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
            <path d={backArrowPath} fill="#1A1A1A" />
          </svg>
        </button>
        {/* Settings icon */}
        <button
          className="absolute right-[16px] top-[90px] cursor-pointer p-1"
          onClick={() => navigate("/settings")}
        >
          <svg width="22" height="21" fill="none" viewBox="0 0 21.746 20.25">
            <path d={settingsIconPath} fill="#1A1A1A" />
          </svg>
        </button>
      </div>

      {/* Avatar overlapping header */}
      <div className="flex flex-col items-center -mt-[52px] pb-4 flex-shrink-0">
        <div className="w-[104px] h-[105px] rounded-full overflow-hidden border-4 border-white">
          <img
            src={img3DAvatars24}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <h2
          className="font-['Inter',sans-serif] text-black text-[27px] mt-3 text-center"
          style={{ fontWeight: 700 }}
        >
          Nguyễn Khắc Trí
        </h2>

        {/* Stats row */}
        <div className="flex items-start gap-8 mt-2">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span
                className="font-['Inter',sans-serif] text-black text-[16px] text-center"
                style={{ fontWeight: 700 }}
              >
                {stat.count}
              </span>
              <span
                className="font-['Inter',sans-serif] text-black text-[16px] text-center"
                style={{ fontWeight: 700 }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Food image grid with "Bài viết của tôi" overlay */}
      <button
        className="relative flex-shrink-0 cursor-pointer w-full"
        style={{ height: 233 }}
        onClick={() => navigate("/my-posts")}
      >
        <img
          src={imgImage39}
          alt="Bài viết của tôi"
          className="w-full h-full object-cover"
          style={{ opacity: 0.7 }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-['Inter',sans-serif] text-black text-[20px] drop-shadow-md"
            style={{ fontWeight: 600 }}
          >
            Bài viết của tôi
          </span>
        </div>
      </button>

      {/* Gap */}
      <div className="h-[25px] bg-white flex-shrink-0" />

      {/* Chef image with "Cộng đồng người dùng" overlay */}
      <button
        className="relative flex-shrink-0 cursor-pointer w-full"
        style={{ height: 268 }}
        onClick={() => navigate("/community")}
      >
        <img
          src={imgImage40}
          alt="Cộng đồng người dùng"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-['Inter',sans-serif] text-white text-[20px] drop-shadow-md"
            style={{ fontWeight: 600 }}
          >
            Cộng đồng người dùng
          </span>
        </div>
      </button>
    </div>
  );
}
