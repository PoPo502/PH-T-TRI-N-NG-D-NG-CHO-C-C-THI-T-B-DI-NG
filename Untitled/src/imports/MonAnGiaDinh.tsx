import clsx from "clsx";
import svgPaths from "./svg-pwrajvt9gi";
import imgImage16 from "figma:asset/0f7aba4dc197df38a5082e05ea509cc53d7f26df.png";
import imgImage36 from "figma:asset/37fa2cae0be365c7e074af510059b07d0f2c42cf.png";
import imgImage37 from "figma:asset/0fc5a1e8b4b87abf8bbcebcf2b82a5dc9cf4d73c.png";

function Vector({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute inset-[10.94%_4.69%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.75 18.7504">
        {children}
      </svg>
    </div>
  );
}
type Heart1Props = {
  additionalClassNames?: string;
};

function Heart1({ children, additionalClassNames = "" }: React.PropsWithChildren<Heart1Props>) {
  return (
    <div className={clsx("overflow-clip", additionalClassNames)}>
      <Vector>{children}</Vector>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14" }} className={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[12px] text-black whitespace-nowrap", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("absolute content-stretch flex h-[40px] items-center justify-center p-[10px] w-[199px]", additionalClassNames)}>
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
        <p className="leading-[normal]">{text}</p>
      </div>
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
        <Heart1 additionalClassNames="absolute inset-0">
          <path d={svgPaths.p3782ba70} fill="var(--fill-0, #1A1A1A)" id="Vector" />
        </Heart1>
      </button>
    );
  }
  return (
    <div className={className || "relative size-[24px]"} data-name="Property 1=Default">
      <button className="absolute block cursor-pointer inset-0 overflow-clip" data-name="Heart">
        <Vector>
          <path d={svgPaths.p3782ba70} fill="var(--fill-0, black)" id="Vector" />
        </Vector>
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

export default function MonAnGiaDinh() {
  return (
    <div className="bg-white relative size-full" data-name="Món ăn gia đình">
      <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[22px] rounded-[28px] top-[119px] w-[355px]" />
      <div className="absolute bg-[#d9d9d9] h-[44px] left-[402px] top-[749px] w-[332px]" />
      <Text text="Thịt kho tàu" additionalClassNames="left-[23px] top-[307px]" />
      <Text1 text="200" additionalClassNames="left-[65px] top-[412px]" />
      <Text1 text="20" additionalClassNames="left-[144px] top-[413px]" />
      <div className="absolute h-[190px] left-[33px] rounded-[24px] top-[120px] w-[338px]" data-name="image 16">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage16} />
      </div>
      <Message className="absolute h-[23.709px] left-[109px] overflow-clip top-[403px] w-[25.124px]" />
      <Heart className="absolute left-[34px] size-[24px] top-[400px]" />
      <div className="absolute left-[342px] size-[27px] top-[60px]" data-name="image 36">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage36} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[101px] not-italic text-[18px] text-black text-center top-[380px] whitespace-nowrap">
        <p className="leading-[normal]">450.9 Calories</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[312px] not-italic text-[18px] text-black text-center top-[413px] whitespace-nowrap">
        <p className="leading-[normal]">30 phút</p>
      </div>
      <div className="absolute contents left-[22px] top-[442px]">
        <div className="absolute bg-[rgba(217,217,217,0.6)] h-[318px] left-[22px] rounded-[28px] top-[442px] w-[355px]" />
        <Text text="Nem rán" additionalClassNames="left-[33px] top-[636px]" />
        <Text1 text="200" additionalClassNames="left-[73px] top-[745px]" />
        <Text1 text="20" additionalClassNames="left-[151px] top-[746px]" />
        <div className="absolute h-[190px] left-[33px] rounded-[24px] top-[450px] w-[338px]" data-name="image 37">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage37} />
        </div>
        <Message className="absolute h-[23.709px] left-[117px] overflow-clip top-[733px] w-[25.124px]" />
        <Heart className="absolute left-[43px] size-[24px] top-[733px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[108px] not-italic text-[18px] text-black text-center top-[709px] whitespace-nowrap">
          <p className="leading-[normal]">450.9 Calories</p>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[309px] not-italic text-[18px] text-black text-center top-[743px] whitespace-nowrap">
          <p className="leading-[normal]">25 phút</p>
        </div>
      </div>
      <div className="absolute bg-white inset-[88.67%_0_0_0] overflow-clip shadow-[0px_-10px_16px_0px_rgba(67,61,55,0.06)]" data-name="Container">
        <div className="-translate-x-1/2 absolute content-stretch flex gap-[50px] items-center justify-center left-1/2 top-[16px]" data-name="Container">
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Home">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Fork & Knife-filled">
              <div className="absolute inset-[12.45%_15.63%_9.37%_12.5%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.25 18.7622">
                  <path d={svgPaths.p19ea5130} fill="var(--fill-0, #F58700)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#f58700] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Công thức
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Saved">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Basket">
              <div className="absolute inset-[4.69%_4.69%_14.06%_4.67%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.752 19.4997">
                  <path d={svgPaths.p201f6840} fill="var(--fill-0, #B3B3B3)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#b3b3b3] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Mua sắm
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Saved">
            <Heart1 additionalClassNames="relative shrink-0 size-[24px]">
              <path d={svgPaths.p3782ba70} fill="var(--fill-0, #B3B3B3)" id="Vector" />
            </Heart1>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#b3b3b3] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Yêu thích
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Cart">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Settings">
              <div className="absolute inset-[7.81%_4.69%_7.81%_4.7%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.746 20.25">
                  <path d={svgPaths.p1f429800} fill="var(--fill-0, #B3B3B3)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#b3b3b3] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Cài đặt
            </p>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bg-white bottom-0 h-[27px] left-1/2 w-[430px]" data-name="HomeIndicator">
          <div className="-translate-x-1/2 absolute bg-[#1a1a1a] bottom-[8px] h-[5px] left-1/2 rounded-[100px] w-[134px]" data-name="Home Indicator" />
        </div>
      </div>
      <div className="absolute contents inset-[6.75%_18.16%_89.24%_15.42%]">
        <div className="absolute bg-white border border-black border-solid inset-[6.75%_18.16%_89.24%_15.42%] rounded-[80px]" />
      </div>
      <div className="absolute inset-[7.55%_77.86%_90.05%_16.67%] overflow-clip" data-name="Search">
        <div className="absolute inset-[12.5%]" data-name="Icon">
          <div className="absolute inset-[-7.94%_-7.58%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 18.25">
              <path d={svgPaths.p9b39380} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[207px] not-italic text-[20px] text-black text-center top-[77px] whitespace-nowrap">
        <p className="leading-[normal]">Gõ vào tên các món ăn</p>
      </div>
      <div className="absolute block cursor-pointer inset-[5.49%_91.29%_91.76%_2.74%] overflow-clip" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}