import { useState } from "react";
import { useNavigate } from "react-router";
import imgFrame153 from "figma:asset/ac6ee95c93eb07ae648b2c6122e37fe26af9e61d.png";

const backArrow =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const cartItems = [
  { id: "1", name: "Thịt lợn (2 lạng)", price: 30000 },
  { id: "2", name: "Thịt bò (1 lạng)", price: 20000 },
  { id: "3", name: "Cá hồi (1 lạng)", price: 35000 },
  { id: "4", name: "Trứng (10 quả)", price: 24000 },
  { id: "5", name: "Thịt dê (1 lạng)", price: 45000 },
];

const SUBTOTAL = cartItems.reduce((s, i) => s + i.price, 0);

// ─── Payment methods ───────────────────────────────────────
type PaymentId = "cod" | "momo" | "vnpay" | "zalopay";

const paymentMethods: { id: PaymentId; label: string; note: string; color: string; emoji: string }[] = [
  { id: "cod", label: "Tiền mặt khi nhận hàng", note: "COD", color: "#4CAF50", emoji: "💵" },
  { id: "momo", label: "Ví MoMo", note: "API Thanh toán", color: "#A50064", emoji: "🟣" },
  { id: "vnpay", label: "VNPay QR", note: "API Thanh toán", color: "#005BAA", emoji: "🔵" },
  { id: "zalopay", label: "ZaloPay", note: "API Thanh toán", color: "#0068FF", emoji: "⚡" },
];

// ─── Delivery partners ─────────────────────────────────────
type DeliveryId = "grab" | "shopee" | "baemin" | "self";

const deliveryPartners: { id: DeliveryId; label: string; eta: string; fee: number; color: string; emoji: string; note: string }[] = [
  { id: "self", label: "Tự đến lấy", eta: "–", fee: 0, color: "#8E8E93", emoji: "🚶", note: "" },
  { id: "grab", label: "GrabMart", eta: "20–35 phút", fee: 15000, color: "#00B14F", emoji: "🟢", note: "API Giao hàng" },
  { id: "shopee", label: "ShopeeFood", eta: "25–40 phút", fee: 12000, color: "#EE4D2D", emoji: "🟠", note: "API Giao hàng" },
  { id: "baemin", label: "Baemin", eta: "30–45 phút", fee: 10000, color: "#3AC5C9", emoji: "🟦", note: "API Giao hàng" },
];

function RadioDot({ active }: { active: boolean }) {
  return (
    <div
      className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
      style={{ borderColor: active ? "#FF383C" : "#D1D5DC" }}
    >
      {active && <div className="w-2.5 h-2.5 rounded-full bg-[#FF383C]" />}
    </div>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [payment, setPayment] = useState<PaymentId>("cod");
  const [delivery, setDelivery] = useState<DeliveryId>("grab");
  const [processing, setProcessing] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const deliveryFee = deliveryPartners.find((d) => d.id === delivery)?.fee ?? 0;
  const total = SUBTOTAL + deliveryFee;

  const handleConfirm = () => {
    if (payment !== "cod") {
      setShowQr(true);
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      navigate("/order-success");
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto">

        {/* ── Header ── */}
        <div className="flex items-center gap-3 px-5 pt-10 pb-3">
          <button className="cursor-pointer p-1" onClick={() => navigate(-1)}>
            <svg width="19" height="16" fill="none" viewBox="0 0 18.75 15.75">
              <path d={backArrow} fill="#1A1A1A" />
            </svg>
          </button>
          <h1
            className="font-['Inter',sans-serif] text-black text-[20px]"
            style={{ fontWeight: 700 }}
          >
            Xác nhận đơn hàng
          </h1>
        </div>

        {/* ── Delivery address ── */}
        <section className="mx-5 mb-4 rounded-[16px] p-4" style={{ backgroundColor: "#F9F9F9" }}>
          <div className="flex items-center gap-2 mb-2">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#FF383C"/>
            </svg>
            <p className="font-['Inter',sans-serif] text-[#FF383C] text-[13px]" style={{ fontWeight: 700 }}>
              Địa chỉ giao hàng
            </p>
          </div>
          <p className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 600 }}>
            Phạm Minh Tâm &nbsp;·&nbsp; (+84) 039*****48
          </p>
          <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[13px] mt-0.5" style={{ fontWeight: 400 }}>
            02 Phan Châu Trinh, Đông Hưng, Hưng Yên
          </p>
        </section>

        {/* ── Order items ── */}
        <section className="mx-5 mb-4">
          <p className="font-['Inter',sans-serif] text-black text-[14px] mb-2" style={{ fontWeight: 700 }}>
            Sản phẩm đặt mua
          </p>
          <div className="rounded-[12px] overflow-hidden mb-3">
            <img src={imgFrame153} alt="Đơn hàng" className="w-full object-contain" />
          </div>
          <div className="space-y-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <span className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 500 }}>
                  {item.name}
                </span>
                <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[14px]" style={{ fontWeight: 500 }}>
                  {item.price.toLocaleString("vi-VN")} đ
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Delivery partners ── */}
        <section className="mx-5 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <p className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 700 }}>
              Đơn vị giao hàng
            </p>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "#FF383C22", color: "#FF383C", fontWeight: 700 }}
            >
              API Giao hàng
            </span>
          </div>
          <div className="space-y-2">
            {deliveryPartners.map((partner) => (
              <button
                key={partner.id}
                className="w-full text-left rounded-[14px] p-3 border transition-all cursor-pointer"
                style={{
                  backgroundColor: delivery === partner.id ? "#FFF0F0" : "#F9F9F9",
                  borderColor: delivery === partner.id ? "#FF383C" : "#F0F0F0",
                }}
                onClick={() => setDelivery(partner.id)}
              >
                <div className="flex items-center gap-3">
                  <RadioDot active={delivery === partner.id} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[16px]">{partner.emoji}</span>
                      <span
                        className="font-['Inter',sans-serif] text-black text-[14px]"
                        style={{ fontWeight: 700, color: partner.color }}
                      >
                        {partner.label}
                      </span>
                      {partner.note && (
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded-full"
                          style={{ backgroundColor: partner.color + "22", color: partner.color, fontWeight: 700 }}
                        >
                          {partner.note}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px]">
                        {partner.eta !== "–" ? `⏱ ${partner.eta}` : "Tự đến lấy tại cửa hàng"}
                      </span>
                      <span
                        className="font-['Inter',sans-serif] text-[13px]"
                        style={{ fontWeight: 700, color: partner.fee === 0 ? "#14AE5C" : "#1A1A1A" }}
                      >
                        {partner.fee === 0 ? "Miễn phí" : `+${partner.fee.toLocaleString("vi-VN")} đ`}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Payment methods ── */}
        <section className="mx-5 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <p className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 700 }}>
              Phương thức thanh toán
            </p>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "#0040FF22", color: "#0040FF", fontWeight: 700 }}
            >
              API Thanh toán
            </span>
          </div>
          <div className="rounded-[16px] overflow-hidden border border-[#F0F0F0]">
            {paymentMethods.map((pm, idx) => (
              <button
                key={pm.id}
                className="w-full text-left flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: payment === pm.id ? "#FFF0F0" : "white",
                  borderBottom: idx < paymentMethods.length - 1 ? "1px solid #F0F0F0" : "none",
                }}
                onClick={() => { setPayment(pm.id); setShowQr(false); }}
              >
                <RadioDot active={payment === pm.id} />
                <span className="text-[18px]">{pm.emoji}</span>
                <div className="flex-1">
                  <p className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 600 }}>
                    {pm.label}
                  </p>
                  {pm.id !== "cod" && (
                    <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[11px]" style={{ fontWeight: 500 }}>
                      Tích hợp {pm.note}
                    </p>
                  )}
                </div>
                <div
                  className="text-white text-[10px] px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: pm.color, fontWeight: 700 }}
                >
                  {pm.note}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── QR mock ── */}
        {showQr && (
          <section className="mx-5 mb-4 rounded-[16px] p-5 flex flex-col items-center" style={{ backgroundColor: "#F9F9F9" }}>
            <p className="font-['Inter',sans-serif] text-black text-[14px] mb-3" style={{ fontWeight: 700 }}>
              Quét mã QR để thanh toán
            </p>
            {/* Mock QR code */}
            <div className="w-[140px] h-[140px] rounded-[12px] border-4 border-[#FF383C] flex items-center justify-center bg-white">
              <div className="grid grid-cols-7 gap-0.5 w-[100px] h-[100px]">
                {Array.from({ length: 49 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-[1px]"
                    style={{
                      backgroundColor: Math.random() > 0.5 ? "#1A1A1A" : "transparent",
                    }}
                  />
                ))}
              </div>
            </div>
            <p className="font-['Inter',sans-serif] text-[#8E8E93] text-[12px] mt-2 text-center" style={{ fontWeight: 500 }}>
              {total.toLocaleString("vi-VN")} đ · {paymentMethods.find(p => p.id === payment)?.label}
            </p>
            <button
              className="mt-3 bg-[#FF383C] rounded-full px-6 py-2 cursor-pointer"
              onClick={() => { setShowQr(false); navigate("/order-success"); }}
            >
              <span className="text-white text-[13px]" style={{ fontWeight: 700 }}>Đã thanh toán xong</span>
            </button>
          </section>
        )}

        {/* ── Price summary ── */}
        <section className="mx-5 mb-6 rounded-[16px] p-4" style={{ backgroundColor: "#F9F9F9" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[14px]" style={{ fontWeight: 500 }}>
              Tạm tính
            </span>
            <span className="font-['Inter',sans-serif] text-black text-[14px]" style={{ fontWeight: 600 }}>
              {SUBTOTAL.toLocaleString("vi-VN")} đ
            </span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-['Inter',sans-serif] text-[#8E8E93] text-[14px]" style={{ fontWeight: 500 }}>
              Phí giao hàng
            </span>
            <span
              className="font-['Inter',sans-serif] text-[14px]"
              style={{ fontWeight: 600, color: deliveryFee === 0 ? "#14AE5C" : "#1A1A1A" }}
            >
              {deliveryFee === 0 ? "Miễn phí" : `+${deliveryFee.toLocaleString("vi-VN")} đ`}
            </span>
          </div>
          <div className="h-px bg-[#E5E5E5] mb-3" />
          <div className="flex items-center justify-between">
            <span className="font-['Inter',sans-serif] text-black text-[16px]" style={{ fontWeight: 700 }}>
              Tổng cộng
            </span>
            <span className="font-['Inter',sans-serif] text-[#FF383C] text-[18px]" style={{ fontWeight: 700 }}>
              {total.toLocaleString("vi-VN")} đ
            </span>
          </div>
        </section>
      </div>

      {/* ── Bottom confirm bar ── */}
      <div className="flex-shrink-0 px-5 pb-5 pt-3 border-t border-[#F0F0F0]">
        <button
          className="w-full rounded-[16px] py-4 flex items-center justify-center gap-2 cursor-pointer transition-opacity"
          style={{ backgroundColor: "#FF383C", opacity: processing ? 0.7 : 1 }}
          onClick={handleConfirm}
          disabled={processing}
        >
          {processing ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span className="font-['Inter',sans-serif] text-white text-[16px]" style={{ fontWeight: 700 }}>
                {payment === "cod" ? "Xác nhận đặt hàng" : "Thanh toán ngay"}
              </span>
              <span className="font-['Inter',sans-serif] text-white/80 text-[14px]" style={{ fontWeight: 500 }}>
                · {total.toLocaleString("vi-VN")} đ
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
