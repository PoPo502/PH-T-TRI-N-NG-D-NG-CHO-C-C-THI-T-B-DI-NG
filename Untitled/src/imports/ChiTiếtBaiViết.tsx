import clsx from "clsx";
import svgPaths from "./svg-v0vgt6e13a";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage16 from "figma:asset/fefa4bb44343dd660b3e03e1398e442f5d1e7e8b.png";

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute inset-[10.94%_4.69%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.75 18.7504">
        {children}
      </svg>
    </div>
  );
}
type ChiTitBaiVitAvatars3DAvatarImageProps = {
  additionalClassNames?: string;
};

function ChiTitBaiVitAvatars3DAvatarImage({ additionalClassNames = "" }: ChiTitBaiVitAvatars3DAvatarImageProps) {
  return (
    <div className={clsx("absolute", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DAvatars24} />
    </div>
  );
}

function ChiTitBaiVitImageImage() {
  return (
    <div className="absolute h-[180px] left-[43px] top-[198px] w-[320px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
    </div>
  );
}
type ChiTitBaiVitTextProps = {
  text: string;
  additionalClassNames?: string;
};

function ChiTitBaiVitText({ text, additionalClassNames = "" }: ChiTitBaiVitTextProps) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14" }} className={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[12px] text-black top-[408px] whitespace-nowrap", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}

function Saved() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[43px] top-[396px]">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Heart">
        <Vector />
      </div>
    </div>
  );
}

function Vector() {
  return (
    <Wrapper>
      <path d={svgPaths.p3782ba70} fill="var(--fill-0, black)" id="Vector" />
    </Wrapper>
  );
}
type HeartProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Heart({ className, property1 = "Default" }: HeartProps) {
  if (property1 === "Variant2") {
    return (
      <button className={className || "block cursor-pointer relative size-[24px]"} data-name="Property 1=Variant2">
        <div className="absolute inset-0 overflow-clip" data-name="Heart">
          <Wrapper>
            <path d={svgPaths.p3782ba70} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </Wrapper>
        </div>
      </button>
    );
  }
  return (
    <div className={className || "relative size-[24px]"} data-name="Property 1=Default">
      <button className="absolute block cursor-pointer inset-0 overflow-clip" data-name="Heart">
        <Vector />
      </button>
    </div>
  );
}

function Message({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="Message">
      <div className="absolute inset-[7.81%_7.81%_10.94%_10.94%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
          <path d={svgPaths.p3ed4bf2} fill="var(--fill-0, #1A1A1A)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Component3DAvatars({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[120px]"} data-name="3D Avatars / 24">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DAvatars24} />
    </div>
  );
}

export default function ChiTitBaiVit() {
  return (
    <div className="bg-white relative size-full" data-name="Chi tiết bài viết">
      <div className="absolute bg-[#f5f5f5] h-[68px] left-[85px] rounded-[16px] top-[460px] w-[211px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[118px] not-italic text-[10px] text-black text-center top-[513px] whitespace-nowrap">
        <p className="leading-[normal]">Chỉnh sửa</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[162.5px] not-italic text-[#ff383c] text-[10px] text-center top-[513px] whitespace-nowrap">
        <p className="leading-[normal]">Xóa</p>
      </div>
      <div className="absolute bg-[#f5f5f5] h-[68px] left-[84px] rounded-[16px] top-[552px] w-[211px]" />
      <div className="absolute contents left-0 top-[29px]">
        <div className="absolute bg-white h-[96px] left-0 top-[29px] w-[402px]" />
        <div className="absolute block cursor-pointer left-[22px] overflow-clip size-[24px] top-[61px]" data-name="Arrow">
          <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
              <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[43px] justify-center leading-[0] left-[135.5px] not-italic text-[20px] text-black text-center top-[72.5px] w-[251px]">
          <p className="leading-[normal]">Chi tiết bài viết</p>
        </div>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[44px] left-[402px] top-[749px] w-[332px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[113px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[127.5px] not-italic text-[12px] text-black text-center top-[181.5px] whitespace-nowrap">
        <p className="leading-[normal]">Em xin bí quyết nướng thịt ạ!</p>
      </div>
      <Component3DAvatars className="absolute h-[35px] left-[43px] top-[129px] w-[44px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[142px] not-italic text-[12px] text-black text-center top-[136.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129.5px] not-italic text-[10px] text-[rgba(0,0,0,0.5)] text-center top-[153px] whitespace-nowrap">
        <p className="leading-[normal]">1 ngày trước</p>
      </div>
      <Saved />
      <ChiTitBaiVitText text="200" additionalClassNames="left-[71px]" />
      <ChiTitBaiVitText text="20" additionalClassNames="left-[148px]" />
      <ChiTitBaiVitImageImage />
      <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[396px] w-[25.124px]" />
      <Heart className="absolute left-[43px] size-[24px] top-[396px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[113px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[127.5px] not-italic text-[12px] text-black text-center top-[181.5px] whitespace-nowrap">
        <p className="leading-[normal]">Em xin bí quyết nướng thịt ạ!</p>
      </div>
      <Component3DAvatars className="absolute h-[35px] left-[43px] top-[129px] w-[44px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[142px] not-italic text-[12px] text-black text-center top-[136.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129.5px] not-italic text-[10px] text-[rgba(0,0,0,0.5)] text-center top-[153px] whitespace-nowrap">
        <p className="leading-[normal]">1 ngày trước</p>
      </div>
      <Saved />
      <ChiTitBaiVitText text="200" additionalClassNames="left-[71px]" />
      <ChiTitBaiVitText text="20" additionalClassNames="left-[148px]" />
      <ChiTitBaiVitImageImage />
      <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[396px] w-[25.124px]" />
      <Heart className="absolute left-[43px] size-[24px] top-[396px]" />
      <ChiTitBaiVitAvatars3DAvatarImage additionalClassNames="inset-[52.63%_80.85%_43.25%_9.7%]" />
      <ChiTitBaiVitAvatars3DAvatarImage additionalClassNames="inset-[91.88%_80.85%_4%_9.7%]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[141.5px] not-italic text-[12px] text-black text-center top-[473.5px] whitespace-nowrap">
        <p className="leading-[normal]">Nguyễn Khắc Trí</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[243.5px] not-italic text-[#8e8e93] text-[12px] text-center top-[472.5px] whitespace-nowrap">
        <p className="leading-[normal]">12/10/2025</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[112.5px] not-italic text-[#8e8e93] text-[12px] text-center top-[495.5px] whitespace-nowrap">
        <p className="leading-[normal]">OK em</p>
      </div>
      <ChiTitBaiVitAvatars3DAvatarImage additionalClassNames="inset-[63.16%_80.85%_32.72%_9.7%]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[141.5px] not-italic text-[12px] text-black text-center top-[567.5px] whitespace-nowrap">
        <p className="leading-[normal]">Nguyễn Khắc Trí</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[243.5px] not-italic text-[#8e8e93] text-[12px] text-center top-[567.5px] whitespace-nowrap">
        <p className="leading-[normal]">12/10/2025</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[132.5px] not-italic text-[#8e8e93] text-[12px] text-center top-[589.5px] whitespace-nowrap">
        <p className="leading-[normal]">Chưa tày đâu</p>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[34px] left-[85px] rounded-[16px] top-[805px] w-[211px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[144px] not-italic text-[#8e8e93] text-[12px] text-center top-[821.5px] whitespace-nowrap">
        <p className="leading-[normal]">Viết bình luận...</p>
      </div>
      <div className="absolute bg-[#0040ff] h-[36px] left-[304px] rounded-[16px] top-[803px] w-[64px]" />
      <p className="absolute font-['DM_Sans:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[326px] text-[12px] text-white top-[813px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`Gửi `}</p>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[118px] not-italic text-[10px] text-black text-center top-[605px] whitespace-nowrap">
        <p className="leading-[normal]">Chỉnh sửa</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[162.5px] not-italic text-[#ff383c] text-[10px] text-center top-[605px] whitespace-nowrap">
        <p className="leading-[normal]">Xóa</p>
      </div>
    </div>
  );
}