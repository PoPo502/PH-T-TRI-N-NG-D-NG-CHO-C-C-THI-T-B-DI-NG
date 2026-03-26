import { useState } from "react";
import { useNavigate } from "react-router";

const backArrowSvg =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const chefHatPath =
  "M24 32C24 26.48 18.63 22 12 22C5.37 22 0 26.48 0 32M12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18Z";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="flex flex-col h-full bg-[#2AD2C1]">
      {/* Top teal header */}
      <div className="relative flex-shrink-0 pt-12 pb-6 px-6" style={{ minHeight: 270 }}>
        {/* Back button */}
        <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center mb-6 cursor-pointer" onClick={() => navigate("/login")}>
          <svg width="16" height="13" fill="none" viewBox="0 0 18.7509 15.7539">
            <path d={backArrowSvg} fill="white" />
          </svg>
        </div>

        {/* Chef hat icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
              <path
                d="M17 21C17.2652 21 17.5196 20.8946 17.7071 20.7071C17.8946 20.5196 18 20.2652 18 20V14.65C18 14.193 18.316 13.806 18.727 13.609C19.578 13.2031 20.2582 12.5095 20.6476 11.6509C21.0371 10.7922 21.1106 9.8236 20.8554 8.91596C20.6002 8.00832 20.0326 7.22 19.2527 6.69015C18.4728 6.16029 17.5308 5.92294 16.593 6.02C16.2068 5.12221 15.5659 4.3573 14.7496 3.81984C13.9333 3.28238 12.9773 2.99594 12 2.99594C11.0227 2.99594 10.0667 3.28238 9.25043 3.81984C8.43413 4.3573 7.79324 5.12221 7.407 6.02C6.46958 5.92362 5.52824 6.1613 4.74893 6.69114C3.96963 7.22097 3.40241 8.00894 3.14729 8.9161C2.89216 9.82327 2.96551 10.7914 3.3544 11.6498C3.7433 12.5081 4.42276 13.2016 5.273 13.608C5.684 13.806 6 14.193 6 14.649V20C6 20.2652 6.10536 20.5196 6.29289 20.7071C6.48043 20.8946 6.73478 21 7 21H17Z"
                stroke="#2AD2C1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <path d="M6 17H18" stroke="#2AD2C1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <h1
          className="font-['Inter',sans-serif] text-white text-[24px] text-center mb-1"
          style={{ fontWeight: 700 }}
        >
          Tham gia Cookapp
        </h1>
        <p className="font-['Inter',sans-serif] text-[#FFEDD4] text-[14px] text-center">
          Tạo tài khoản để bắt đầu nấu ăn
        </p>
      </div>

      {/* White card */}
      <div className="flex-1 bg-white rounded-tl-[24px] rounded-tr-[24px] overflow-y-auto">
        <div className="px-6 pt-8 pb-8">
          <h2
            className="font-['Inter',sans-serif] text-[#101828] text-[24px] mb-5"
            style={{ fontWeight: 700 }}
          >
            Đăng ký
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full name */}
            <div className="flex flex-col gap-2">
              <label
                className="font-['Inter',sans-serif] text-[#364153] text-[14px]"
                style={{ fontWeight: 600 }}
              >
                Họ và tên
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="18" height="18" fill="none" viewBox="0 0 20 20">
                    <circle cx="10" cy="6" r="4" stroke="#99A1AF" strokeWidth="1.67" />
                    <path d="M1 19C1 15.13 5.03 12 10 12C14.97 12 19 15.13 19 19" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Nguyễn Văn A"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#D1D5DC] rounded-[14px] pl-12 pr-4 py-3.5 font-['Inter',sans-serif] text-[16px] text-[rgba(10,10,10,0.5)] outline-none focus:border-[#2AD2C1] transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                className="font-['Inter',sans-serif] text-[#364153] text-[14px]"
                style={{ fontWeight: 600 }}
              >
                Email
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="18" height="14" fill="none" viewBox="0 0 20 16">
                    <rect x="1" y="1" width="18" height="14" rx="2" stroke="#99A1AF" strokeWidth="1.67" />
                    <path d="M1 4L10 9.5L19 4" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type="email"
                  placeholder="email@cua.ban"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#D1D5DC] rounded-[14px] pl-12 pr-4 py-3.5 font-['Inter',sans-serif] text-[16px] text-[rgba(10,10,10,0.5)] outline-none focus:border-[#2AD2C1] transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label
                className="font-['Inter',sans-serif] text-[#364153] text-[14px]"
                style={{ fontWeight: 600 }}
              >
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="16" height="20" fill="none" viewBox="0 0 16 20">
                    <rect x="1" y="8" width="14" height="11" rx="2" stroke="#99A1AF" strokeWidth="1.67" />
                    <path d="M4 8V5C4 2.79 5.79 1 8 1C10.21 1 12 2.79 12 5V8" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Tạo mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-[#D1D5DC] rounded-[14px] pl-12 pr-12 py-3.5 font-['Inter',sans-serif] text-[16px] text-[rgba(10,10,10,0.5)] outline-none focus:border-[#2AD2C1] transition-colors"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                  <svg width="18" height="12" fill="none" viewBox="0 0 20 14">
                    <path d="M1 7C1 7 4 1 10 1C16 1 19 7 19 7C19 7 16 13 10 13C4 13 1 7 1 7Z" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                    <circle cx="10" cy="7" r="2.5" stroke="#99A1AF" strokeWidth="1.67" />
                  </svg>
                </button>
              </div>
              <p className="font-['Inter',sans-serif] text-[#6A7282] text-[12px]">Ít nhất 8 ký tự</p>
            </div>

            {/* Confirm password */}
            <div className="flex flex-col gap-2">
              <label
                className="font-['Inter',sans-serif] text-[#364153] text-[14px]"
                style={{ fontWeight: 600 }}
              >
                Xác nhận mật khẩu
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg width="16" height="20" fill="none" viewBox="0 0 16 20">
                    <rect x="1" y="8" width="14" height="11" rx="2" stroke="#99A1AF" strokeWidth="1.67" />
                    <path d="M4 8V5C4 2.79 5.79 1 8 1C10.21 1 12 2.79 12 5V8" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Nhập lại mật khẩu"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-[#D1D5DC] rounded-[14px] pl-12 pr-12 py-3.5 font-['Inter',sans-serif] text-[16px] text-[rgba(10,10,10,0.5)] outline-none focus:border-[#2AD2C1] transition-colors"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <svg width="18" height="12" fill="none" viewBox="0 0 20 14">
                    <path d="M1 7C1 7 4 1 10 1C16 1 19 7 19 7C19 7 16 13 10 13C4 13 1 7 1 7Z" stroke="#99A1AF" strokeWidth="1.67" strokeLinecap="round" />
                    <circle cx="10" cy="7" r="2.5" stroke="#99A1AF" strokeWidth="1.67" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <button
                type="button"
                className="mt-0.5 w-4 h-4 rounded border-2 border-[#D1D5DC] flex-shrink-0 flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: agreed ? "#2AD2C1" : "white", borderColor: agreed ? "#2AD2C1" : "#D1D5DC" }}
                onClick={() => setAgreed(!agreed)}
              >
                {agreed && <span className="text-white text-[10px]">✓</span>}
              </button>
              <div className="font-['Inter',sans-serif] text-[#4A5565] text-[14px] leading-relaxed">
                Tôi đồng ý với{" "}
                <span className="text-[#FF383C] cursor-pointer" style={{ fontWeight: 600 }}>
                  Điều khoản & Điều kiện
                </span>{" "}
                và{" "}
                <span className="text-[#F44336] cursor-pointer" style={{ fontWeight: 600 }}>
                  Chính sách bảo mật
                </span>
              </div>
            </div>

            {/* Register button */}
            <button
              type="submit"
              className="w-full bg-[#BF0502] rounded-[14px] py-4 cursor-pointer hover:bg-[#A00401] transition-colors"
            >
              <span
                className="font-['Inter',sans-serif] text-white text-[16px]"
                style={{ fontWeight: 600 }}
              >
                Tạo tài khoản
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-4">
            <div className="flex-1 h-px bg-[#D1D5DC]" />
            <span className="font-['Inter',sans-serif] text-[#6A7282] text-[14px]">Hoặc đăng ký với</span>
            <div className="flex-1 h-px bg-[#D1D5DC]" />
          </div>

          {/* Social login */}
          <div className="flex gap-3">
            <button className="flex-1 border border-[#E5E7EB] rounded-[14px] py-3 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.39a4.62 4.62 0 0 1-1.99 3.03v2.52h3.22c1.88-1.73 2.98-4.29 2.98-7.34z" fill="#4285F4"/>
                <path d="M10 20c2.7 0 4.97-.9 6.62-2.43l-3.22-2.52c-.9.6-2.05.95-3.4.95-2.6 0-4.8-1.75-5.59-4.12H1.09v2.6A10 10 0 0 0 10 20z" fill="#34A853"/>
                <path d="M4.41 11.88A5.94 5.94 0 0 1 4.1 10c0-.65.11-1.28.31-1.88V5.52H1.09A10 10 0 0 0 0 10c0 1.62.39 3.14 1.09 4.48l3.32-2.6z" fill="#FBBC05"/>
                <path d="M10 3.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.93 9.93 0 0 0 10 0 10 10 0 0 0 1.09 5.52l3.32 2.6C5.2 5.71 7.4 3.96 10 3.96z" fill="#EA4335"/>
              </svg>
              <span className="font-['Inter',sans-serif] text-[#364153] text-[16px]" style={{ fontWeight: 600 }}>Google</span>
            </button>
            <button className="flex-1 border border-[#E5E7EB] rounded-[14px] py-3 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" fill="#364153"/>
              </svg>
              <span className="font-['Inter',sans-serif] text-[#364153] text-[16px]" style={{ fontWeight: 600 }}>Facebook</span>
            </button>
          </div>

          {/* Login link */}
          <div className="flex items-center justify-center gap-1 mt-5">
            <span className="font-['Inter',sans-serif] text-[#4A5565] text-[16px]">Đã có tài khoản?</span>
            <button className="cursor-pointer" onClick={() => navigate("/login")}>
              <span className="font-['Inter',sans-serif] text-[#FF383C] text-[16px]" style={{ fontWeight: 600 }}>
                Đăng nhập
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
