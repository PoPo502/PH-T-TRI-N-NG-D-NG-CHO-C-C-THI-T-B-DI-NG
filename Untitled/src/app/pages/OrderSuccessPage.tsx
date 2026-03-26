import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  // Simulate delivery status updates
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1500),
      setTimeout(() => setStep(2), 3500),
      setTimeout(() => setStep(3), 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const trackingSteps = [
    {
      id: 0,
      label: "Đơn hàng đã được xác nhận",
      sub: "Hệ thống đã ghi nhận đơn hàng",
      icon: "✅",
      time: "Vừa xong",
    },
    {
      id: 1,
      label: "Đang chuẩn bị hàng",
      sub: "Cửa hàng đang đóng gói nguyên liệu",
      icon: "📦",
      time: step >= 1 ? "1 phút trước" : "–",
    },
    {
      id: 2,
      label: "GrabMart đang lấy hàng",
      sub: "Tài xế đang trên đường đến cửa hàng",
      icon: "🛵",
      time: step >= 2 ? "3 phút trước" : "–",
    },
    {
      id: 3,
      label: "Đang giao đến bạn",
      sub: "Dự kiến 20–35 phút",
      icon: "🏠",
      time: step >= 3 ? "5 phút trước" : "–",
    },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {/* Success banner */}
        <div className="pt-14 pb-6 flex flex-col items-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "#14AE5C22" }}
          >
            <span className="text-[40px]">🎉</span>
          </div>
          <h1
            className="font-['Inter',sans-serif] text-black text-[24px] text-center"
            style={{ fontWeight: 700 }}
          >
            Đặt hàng thành công!
          </h1>
          <p
            className="font-['Inter',sans-serif] text-[#8E8E93] text-[14px] text-center mt-1"
            style={{ fontWeight: 400 }}
          >
            Mã đơn hàng: #CK{Math.floor(100000 + Math.random() * 900000)}
          </p>
        </div>

        {/* API badges */}
        <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
          {[
            { label: "Firebase DB", color: "#FF7043" },
            { label: "GrabMart API", color: "#00B14F" },
            { label: "Thanh toán API", color: "#0040FF" },
          ].map((badge) => (
            <span
              key={badge.label}
              className="text-white text-[11px] px-3 py-1 rounded-full"
              style={{ backgroundColor: badge.color, fontWeight: 700 }}
            >
              {badge.label}
            </span>
          ))}
        </div>

        {/* Order summary */}
        <div className="rounded-[16px] p-4 mb-5" style={{ backgroundColor: "#F9F9F9" }}>
          <p className="font-['Inter',sans-serif] text-black text-[14px] mb-3" style={{ fontWeight: 700 }}>
            Thông tin đơn hàng
          </p>
          <div className="space-y-2">
            {[
              { label: "Địa chỉ", value: "02 Phan Châu Trinh, Hưng Yên" },
              { label: "Đơn vị giao", value: "🟢 GrabMart" },
              { label: "Thanh toán", value: "💵 Tiền mặt khi nhận" },
              { label: "Tổng tiền", value: "169.000 đ" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[13px]" style={{ fontWeight: 500 }}>
                  {row.label}
                </span>
                <span className="font-['Inter',sans-serif] text-black text-[13px]" style={{ fontWeight: 600 }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery tracking */}
        <div className="rounded-[16px] p-4 mb-6" style={{ backgroundColor: "#F9F9F9" }}>
          <div className="flex items-center gap-2 mb-4">
            <p className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 700 }}>
              Theo dõi đơn hàng
            </p>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "#00B14F22", color: "#00B14F", fontWeight: 700 }}
            >
              GrabMart API
            </span>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-[15px] top-4 bottom-4 w-0.5 transition-all duration-1000"
              style={{ backgroundColor: "#E5E5E5" }}
            />
            {/* Active progress line */}
            <div
              className="absolute left-[15px] top-4 w-0.5 transition-all duration-1000"
              style={{
                backgroundColor: "#00B14F",
                height: `${(step / (trackingSteps.length - 1)) * 85}%`,
              }}
            />

            <div className="space-y-5">
              {trackingSteps.map((ts, idx) => {
                const done = idx <= step;
                return (
                  <div key={ts.id} className="flex items-start gap-4">
                    {/* Dot */}
                    <div
                      className="w-[30px] h-[30px] rounded-full flex items-center justify-center flex-shrink-0 z-10 text-[14px] border-2 transition-all duration-500"
                      style={{
                        backgroundColor: done ? "white" : "#F0F0F0",
                        borderColor: done ? "#00B14F" : "#E5E5E5",
                      }}
                    >
                      {done ? ts.icon : "○"}
                    </div>

                    {/* Text */}
                    <div className="flex-1 pt-0.5">
                      <p
                        className="font-['Inter',sans-serif] text-[14px] transition-colors duration-500"
                        style={{ fontWeight: 700, color: done ? "#1A1A1A" : "#8E8E93" }}
                      >
                        {ts.label}
                      </p>
                      <p
                        className="font-['Inter',sans-serif] text-[12px] transition-colors duration-500"
                        style={{ fontWeight: 400, color: done ? "#8E8E93" : "#BDBDBD" }}
                      >
                        {ts.sub}
                      </p>
                    </div>

                    {/* Time */}
                    {done && (
                      <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[11px] pt-1" style={{ fontWeight: 500 }}>
                        {ts.time}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tech stack note */}
        <div
          className="rounded-[16px] p-4 mb-4 border border-dashed"
          style={{ borderColor: "#D1D5DC" }}
        >
          <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px] text-center mb-2" style={{ fontWeight: 600 }}>
            🔧 Công nghệ sẽ tích hợp (dự kiến)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: "🗄️", text: "Firebase / SQLite", sub: "Lưu trữ đơn hàng" },
              { icon: "🛵", text: "GrabMart API", sub: "Theo dõi giao hàng" },
              { icon: "💳", text: "VNPay / MoMo", sub: "Thanh toán trực tuyến" },
              { icon: "📍", text: "Map API", sub: "Định vị cửa hàng" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 p-2 rounded-[10px]" style={{ backgroundColor: "#F5F5F5" }}>
                <span className="text-[16px]">{item.icon}</span>
                <div>
                  <p className="font-['Inter',sans-serif] text-black text-[11px]" style={{ fontWeight: 700 }}>
                    {item.text}
                  </p>
                  <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[10px]" style={{ fontWeight: 400 }}>
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 px-5 pb-6 pt-3 flex flex-col gap-3 border-t border-[#F0F0F0]">
        <button
          className="w-full py-4 rounded-[16px] cursor-pointer"
          style={{ backgroundColor: "#FF383C" }}
          onClick={() => navigate("/")}
        >
          <span className="font-['Inter',sans-serif] text-white text-[16px]" style={{ fontWeight: 700 }}>
            Về trang chủ
          </span>
        </button>
        <button
          className="w-full py-3 rounded-[16px] border border-[#F0F0F0] cursor-pointer"
          onClick={() => navigate("/shopping")}
        >
          <span className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 600 }}>
            Tiếp tục mua sắm
          </span>
        </button>
      </div>
    </div>
  );
}
