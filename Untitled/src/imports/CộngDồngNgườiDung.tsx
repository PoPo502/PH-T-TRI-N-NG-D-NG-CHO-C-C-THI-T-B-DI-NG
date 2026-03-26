import clsx from "clsx";
import svgPaths from "./svg-g25t9ox3ds";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage16 from "figma:asset/fefa4bb44343dd660b3e03e1398e442f5d1e7e8b.png";
import imgImage17 from "figma:asset/8ea45f361ce4635d09e79bdcb8e98280e09347af.png";
import imgImage36 from "figma:asset/37fa2cae0be365c7e074af510059b07d0f2c42cf.png";

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute inset-[10.94%_4.69%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.75 18.7504">
        {children}
      </svg>
    </div>
  );
}
type CngDngNgiDungImageImageProps = {
  additionalClassNames?: string;
};

function CngDngNgiDungImageImage({ additionalClassNames = "" }: CngDngNgiDungImageImageProps) {
  return (
    <div className={clsx("absolute h-[180px] left-[43px] w-[320px]", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage17} />
    </div>
  );
}
type CngDngNgiDungTextProps = {
  text: string;
  additionalClassNames?: string;
};

function CngDngNgiDungText({ text, additionalClassNames = "" }: CngDngNgiDungTextProps) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14" }} className={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[12px] text-black whitespace-nowrap", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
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

export default function CngDngNgiDung() {
  return (
    <div className="bg-white relative size-full" data-name="Cộng đồng người dùng">
      <div className="absolute contents left-0 top-[28px]">
        <div className="absolute bg-white h-[96px] left-0 top-[28px] w-[402px]" />
        <div className="absolute block cursor-pointer left-[22px] overflow-clip size-[24px] top-[60px]" data-name="Arrow">
          <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
              <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[43px] justify-center leading-[0] left-[125.5px] not-italic text-[20px] text-black text-center top-[71.5px] w-[251px]">
          <p className="leading-[normal]">Cộng đồng</p>
        </div>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[44px] left-[402px] top-[749px] w-[332px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[112px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[127.5px] not-italic text-[12px] text-black text-center top-[180.5px] whitespace-nowrap">
        <p className="leading-[normal]">Em xin bí quyết nướng thịt ạ!</p>
      </div>
      <Component3DAvatars className="absolute h-[35px] left-[43px] top-[128px] w-[44px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[142px] not-italic text-[12px] text-black text-center top-[135.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129.5px] not-italic text-[10px] text-[rgba(0,0,0,0.5)] text-center top-[151px] whitespace-nowrap">
        <p className="leading-[normal]">1 ngày trước</p>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[43px] top-[395px]" data-name="Saved">
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Heart">
          <Vector />
        </div>
      </div>
      <CngDngNgiDungText text="200" additionalClassNames="left-[71px] top-[407px]" />
      <CngDngNgiDungText text="20" additionalClassNames="left-[148px] top-[407px]" />
      <div className="absolute h-[180px] left-[43px] top-[197px] w-[320px]" data-name="image 16">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
      </div>
      <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[395px] w-[25.124px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[458px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[114.5px] not-italic text-[12px] text-black text-center top-[526.5px] whitespace-nowrap">
        <p className="leading-[normal]">Chia sẻ bí quyết làm gỏi.</p>
      </div>
      <Component3DAvatars className="absolute h-[35px] left-[43px] top-[471px] w-[44px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[147.5px] not-italic text-[12px] text-black text-center top-[478.5px] whitespace-nowrap">
        <p className="leading-[normal]">Nguyễn Khắc Trí</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129.5px] not-italic text-[10px] text-[rgba(0,0,0,0.5)] text-center top-[495px] whitespace-nowrap">
        <p className="leading-[normal]">2 ngày trước</p>
      </div>
      <CngDngNgiDungText text="20" additionalClassNames="left-[148px] top-[753px]" />
      <CngDngNgiDungImageImage additionalClassNames="top-[546px]" />
      <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[741px] w-[25.124px]" />
      <div className="absolute content-stretch flex flex-col items-center left-[43px] top-[741px]" data-name="Saved">
        <Heart className="relative shrink-0 size-[24px]" />
      </div>
      <CngDngNgiDungText text="200" additionalClassNames="left-[71px] top-[753px]" />
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[25px] rounded-[16px] top-[803px] w-[355px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[114.5px] not-italic text-[12px] text-black text-center top-[871.5px] whitespace-nowrap">
        <p className="leading-[normal]">Chia sẻ bí quyết làm gỏi.</p>
      </div>
      <Component3DAvatars className="absolute h-[35px] left-[43px] top-[816px] w-[44px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[146.5px] not-italic text-[12px] text-black text-center top-[823.5px] whitespace-nowrap">
        <p className="leading-[normal]">Phạm Đức Quân</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129.5px] not-italic text-[10px] text-[rgba(0,0,0,0.5)] text-center top-[840px] whitespace-nowrap">
        <p className="leading-[normal]">2 ngày trước</p>
      </div>
      <CngDngNgiDungText text="20" additionalClassNames="left-[148px] top-[1098px]" />
      <CngDngNgiDungImageImage additionalClassNames="top-[891px]" />
      <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[1086px] w-[25.124px]" />
      <div className="absolute content-stretch flex flex-col items-center left-[43px] top-[1086px]" data-name="Saved">
        <Heart className="relative shrink-0 size-[24px]" />
      </div>
      <CngDngNgiDungText text="200" additionalClassNames="left-[71px] top-[1098px]" />
      <Heart className="absolute left-[43px] size-[24px] top-[395px]" />
      <div className="absolute left-[342px] size-[27px] top-[60px]" data-name="image 36">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage36} />
      </div>
    </div>
  );
}