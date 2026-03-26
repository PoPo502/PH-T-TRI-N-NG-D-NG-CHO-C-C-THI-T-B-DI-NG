import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import svgPaths from "./svg-ypolg12wbz";
import imgImage38 from "figma:asset/fe94004c0e3f385d588151624d08ec566c45db88.png";

export default function ToBaiVit() {
  return (
    <div className="bg-white relative size-full" data-name="Tạo bài viết">
      <div className="absolute contents left-[-14px] top-[31px]">
        <div className="absolute bg-white h-[96px] left-0 top-[31px] w-[402px]" />
        <div className="absolute block cursor-pointer left-[22px] overflow-clip size-[24px] top-[63px]" data-name="Arrow">
          <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
              <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[111.5px] not-italic text-[20px] text-black text-center top-[75px] w-[251px]">
          <p className="leading-[normal]">Bài đăng</p>
        </div>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[44px] left-[402px] top-[749px] w-[332px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[111px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[100.5px] not-italic text-[#8e8e93] text-[20px] text-center top-[201px] whitespace-nowrap">
        <p className="leading-[normal]">Viết gì đó ...</p>
      </div>
      <div className="absolute h-[35px] left-[43px] top-[126px] w-[44px]" data-name="3D Avatars / 24">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DAvatars24} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[140px] not-italic text-[12px] text-black text-center top-[137.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương</p>
      </div>
      <div className="absolute bg-[#0040ff] h-[25px] left-[314px] rounded-[16px] top-[451px] w-[66px]" />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[332px] text-[12px] text-white top-[455px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Đăng
      </p>
      <div className="absolute left-[34px] size-[45px] top-[377px]" data-name="image 38">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage38} />
      </div>
    </div>
  );
}