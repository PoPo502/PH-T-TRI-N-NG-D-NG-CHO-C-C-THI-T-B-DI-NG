import clsx from "clsx";
import svgPaths from "./svg-aa2jcd8dze";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage37 from "figma:asset/8ea45f361ce4635d09e79bdcb8e98280e09347af.png";
import imgImage44 from "figma:asset/59107f4a72aec5becb13de2c41bc1d739a03bff0.png";

function HelperbuttonVector({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute inset-[10.94%_4.69%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.75 18.7504">
        {children}
      </svg>
    </div>
  );
}
type MuChiaSQuaMngXaHiTextProps = {
  text: string;
  additionalClassNames?: string;
};

function MuChiaSQuaMngXaHiText({ text, additionalClassNames = "" }: MuChiaSQuaMngXaHiTextProps) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14" }} className={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[12px] text-black top-[1098px] whitespace-nowrap", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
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
          <HelperbuttonVector>
            <path d={svgPaths.p3782ba70} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </HelperbuttonVector>
        </div>
      </button>
    );
  }
  return (
    <div className={className || "relative size-[24px]"} data-name="Property 1=Default">
      <button className="absolute block cursor-pointer inset-0 overflow-clip" data-name="Heart">
        <HelperbuttonVector>
          <path d={svgPaths.p3782ba70} fill="var(--fill-0, black)" id="Vector" />
        </HelperbuttonVector>
      </button>
    </div>
  );
}

export default function MuChiaSQuaMngXaHi() {
  return (
    <div className="bg-white relative size-full" data-name="Mẫu chia sẻ qua mạng xã hội">
      <div className="absolute contents left-0 top-[28px]">
        <div className="absolute bg-white h-[96px] left-0 top-[28px] w-[402px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[43px] justify-center leading-[0] left-[195.5px] not-italic text-[20px] text-black text-center top-[65.5px] w-[251px]">
          <p className="leading-[normal]">Bài viết mới</p>
        </div>
        <div className="absolute block cursor-pointer left-[18px] overflow-clip size-[24px] top-[52px]" data-name="Arrow">
          <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
              <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[44px] left-[402px] top-[749px] w-[332px]" />
      <div className="absolute h-[35px] left-[30px] top-[90px] w-[44px]" data-name="3D Avatars / 24">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DAvatars24} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[129px] not-italic text-[12px] text-black text-center top-[107.5px] whitespace-nowrap">
        <p className="leading-[normal]">Lê Tiến Dương</p>
      </div>
      <MuChiaSQuaMngXaHiText text="20" additionalClassNames="left-[148px]" />
      <div className="absolute h-[180px] left-[43px] top-[891px] w-[320px]" data-name="image 37">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage37} />
      </div>
      <div className="absolute h-[23.709px] left-[117px] overflow-clip top-[1086px] w-[25.124px]" data-name="Message">
        <div className="absolute inset-[7.81%_7.81%_10.94%_10.94%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
            <path d={svgPaths.p3ed4bf2} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[43px] top-[1086px]" data-name="Saved">
        <Heart className="relative shrink-0 size-[24px]" />
      </div>
      <MuChiaSQuaMngXaHiText text="200" additionalClassNames="left-[71px]" />
      <div className="absolute h-[674px] left-[31px] top-[134px] w-[340px]" data-name="image 44">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[117.99%] left-[-2.51%] max-w-none top-[-11.6%] w-[105.32%]" src={imgImage44} />
        </div>
      </div>
      <div className="absolute bg-[#0040ff] h-[25px] left-[305px] rounded-[16px] top-[827px] w-[66px]" />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[323px] text-[12px] text-white top-[831px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Đăng
      </p>
      <div className="absolute bg-[#d9d9d9] h-[25px] left-[31px] rounded-[16px] top-[827px] w-[94px]" />
      <p className="absolute font-['DM_Sans:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[35px] text-[12px] text-black top-[831px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Quyền riêng tư
      </p>
    </div>
  );
}