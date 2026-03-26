import { useState } from "react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";

const backArrow =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const trashIcon = (
  <svg width="20" height="22" fill="none" viewBox="0 0 24 24">
    <path
      d="M3 6H5H21M19 6L18.1 19.1A2 2 0 0116.1 21H7.9A2 2 0 015.9 19.1L5 6M8 6V4A2 2 0 0110 2H14A2 2 0 0116 4V6"
      stroke="#888"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

const initialCart: CartItem[] = [
  { id: "1", name: "Nguyên liệu 1", price: 35000, qty: 2 },
  { id: "2", name: "Nguyên liệu 3", price: 36000, qty: 2 },
  { id: "3", name: "Nguyên liệu E", price: 35000, qty: 2 },
  { id: "4", name: "Nguyên liệu N", price: 250000, qty: 2 },
  { id: "5", name: "Nguyên liệu A", price: 20000, qty: 2 },
];

function formatPrice(n: number) {
  return n.toLocaleString("vi-VN") + ".000";
}
function formatRaw(n: number) {
  return n.toLocaleString("vi-VN");
}

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>(initialCart);

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center px-4 pt-10 pb-4 flex-shrink-0">
        <button
          className="cursor-pointer p-1"
          onClick={() => navigate(-1)}
        >
          <svg width="19" height="16" fill="none" viewBox="0 0 18.75 15.75">
            <path d={backArrow} fill="#1A1A1A" />
          </svg>
        </button>
      </div>

      {/* Title */}
      <div className="px-4 pb-2 flex-shrink-0">
        <div className="inline-block bg-[#FF7043] px-3 py-1 rounded-md">
          <h1
            className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[22px]"
            style={{ fontWeight: 500 }}
          >
            Giỏ hàng của bạn
          </h1>
        </div>
      </div>

      {/* Cart items */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <p className="font-['Inter',sans-serif] text-gray-400 text-[16px]">
              Giỏ hàng trống
            </p>
            <button
              className="bg-[#FF383C] rounded-[80px] px-6 py-2.5 cursor-pointer"
              onClick={() => navigate("/shopping")}
            >
              <span className="font-['Inter',sans-serif] text-white text-[16px]">
                Mua sắm ngay
              </span>
            </button>
          </div>
        ) : (
          <div className="space-y-0">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center py-3.5 border-b border-[#F0F0F0]"
              >
                {/* Name */}
                <div className="flex-1">
                  <p
                    className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[18px]"
                    style={{ fontWeight: 500 }}
                  >
                    {item.name}
                  </p>
                </div>

                {/* Price box */}
                <div
                  className="flex items-center justify-center rounded-[4px] px-3 py-1.5 mx-3"
                  style={{
                    backgroundColor: "#8E8E93",
                    border: "1px solid black",
                    minWidth: 90,
                  }}
                >
                  <span
                    className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[16px]"
                    style={{ fontWeight: 500 }}
                  >
                    {item.price.toLocaleString("vi-VN")}
                  </span>
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-1">
                  <button
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer text-white text-[18px]"
                    style={{ backgroundColor: "#FF7043" }}
                    onClick={() => changeQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span
                    className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[18px] w-5 text-center"
                    style={{ fontWeight: 500 }}
                  >
                    {item.qty}
                  </span>
                  <button
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer text-white text-[18px]"
                    style={{ backgroundColor: "#FF7043" }}
                    onClick={() => changeQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>

                {/* Delete */}
                <button
                  className="ml-2 cursor-pointer"
                  onClick={() => removeItem(item.id)}
                >
                  {trashIcon}
                </button>
              </div>
            ))}

            {/* Total */}
            {cart.length > 0 && (
              <div className="flex items-center justify-end pt-4 pr-1 gap-4">
                <span
                  className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[20px]"
                  style={{ fontWeight: 500 }}
                >
                  Tổng
                </span>
                <div
                  className="flex items-center justify-center rounded-[4px] px-4 py-2"
                  style={{
                    backgroundColor: "#8E8E93",
                    border: "1px solid black",
                    minWidth: 110,
                  }}
                >
                  <span
                    className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[18px]"
                    style={{ fontWeight: 500 }}
                  >
                    {total.toLocaleString("vi-VN")}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Checkout bar */}
      {cart.length > 0 && (
        <button
          className="flex-shrink-0 w-full flex items-center cursor-pointer"
          style={{ backgroundColor: "#FF7043", minHeight: 72 }}
          onClick={() => navigate("/checkout")}
        >
          <div className="flex-1 flex items-center justify-start pl-4">
            <span
              className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[28px]"
              style={{ fontWeight: 500 }}
            >
              Thanh toán
            </span>
          </div>
          <div className="flex items-center justify-end pr-4">
            <span
              className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[28px]"
              style={{ fontWeight: 500 }}
            >
              {total.toLocaleString("vi-VN")} đ
            </span>
          </div>
        </button>
      )}

      <BottomNav activeTab="shopping" />
    </div>
  );
}
