import clsx from "clsx";
import svgPaths from "./svg-79sfphtl0o";
type TrangThongBaoHelperProps = {
  additionalClassNames?: string;
};

function TrangThongBaoHelper({ additionalClassNames = "" }: TrangThongBaoHelperProps) {
  return (
    <div className={clsx("absolute h-0 left-[12px] w-[378px]", additionalClassNames)}>
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 378 1">
          <line id="Line 8" stroke="var(--stroke-0, #D9D9D9)" x2="378" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}

export default function TrangThongBao() {
  return (
    <div className="bg-white relative size-full" data-name="Trang Thông báo">
      <div className="absolute h-[130px] left-0 top-0 w-[402px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 402 130">
          <path d={svgPaths.p387c2780} fill="var(--fill-0, #2AD2C1)" id="Rectangle 17" />
        </svg>
      </div>
      <div className="absolute block cursor-pointer left-[12px] overflow-clip size-[24px] top-[97px]" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[212px] not-italic text-[20px] text-black text-center top-[110px] whitespace-nowrap">
        <p className="leading-[normal]">Thông báo</p>
      </div>
      <div className="absolute h-[39px] left-[113px] overflow-clip top-[86px] w-[40px]" data-name="notifications">
        <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
            <path d={svgPaths.p15aa46c0} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <TrangThongBaoHelper additionalClassNames="top-[217px]" />
      <TrangThongBaoHelper additionalClassNames="top-[390px]" />
      <TrangThongBaoHelper additionalClassNames="top-[306px]" />
      <TrangThongBaoHelper additionalClassNames="top-[824px]" />
      <TrangThongBaoHelper additionalClassNames="top-[743px]" />
      <TrangThongBaoHelper additionalClassNames="top-[652px]" />
      <TrangThongBaoHelper additionalClassNames="top-[564px]" />
      <TrangThongBaoHelper additionalClassNames="top-[477px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[145.5px] not-italic text-[14px] text-black text-center top-[202.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương đã thích bài viết của bạn</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[159px] not-italic text-[14px] text-black text-center top-[291.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương đã bình luận bài viết của bạn</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[42px] not-italic text-[#0090ff] text-[10px] text-center top-[182px] whitespace-nowrap">
        <p className="leading-[normal]">1 ngày trước</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[38px] not-italic text-[#0090ff] text-[10px] text-center top-[272px] whitespace-nowrap">
        <p className="leading-[normal]">1 giờ trước</p>
      </div>
    </div>
  );
}