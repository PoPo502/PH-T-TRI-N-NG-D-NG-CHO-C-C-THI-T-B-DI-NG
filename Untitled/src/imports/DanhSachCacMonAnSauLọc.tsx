import clsx from "clsx";
import svgPaths from "./svg-b28zlh4hv0";
import imgRectangle6 from "figma:asset/a802a8947a870f78726559a35594ed352a5d5ffe.png";
import imgRectangle7 from "figma:asset/6390c4df5b9668da8b88d7de3be6af6ff9100f53.png";
import imgRectangle22 from "figma:asset/1ed240178a1153065e82b73ee77ee46bbc7f6ea2.png";
import imgImage37 from "figma:asset/e8c0af790d6f4fb6358c34d62fd08069774ef288.png";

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
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative rounded-[8px] shrink-0", additionalClassNames)}>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[12px] py-[8px] relative">{children}</div>
      </div>
    </div>
  );
}
type DanhSachCacMonAnSauLcPaginationPageTextProps = {
  text: string;
};

function DanhSachCacMonAnSauLcPaginationPageText({ text }: DanhSachCacMonAnSauLcPaginationPageTextProps) {
  return (
    <Wrapper>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-none not-italic relative shrink-0 text-[#1e1e1e] text-[16px] whitespace-nowrap">{text}</p>
    </Wrapper>
  );
}

function DanhSachCacMonAnSauLcIcon() {
  return (
    <div className="absolute inset-[0.57%_95.27%_97.83%_1.99%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
        <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #FEF7FF)" id="icon" />
      </svg>
    </div>
  );
}
type Text3Props = {
  text: string;
  additionalClassNames?: string;
};

function Text3({ text, additionalClassNames = "" }: Text3Props) {
  return (
    <div style={{ fontVariationSettings: "'opsz' 14" }} className={additionalClassNames}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}
type Text2Props = {
  text: string;
  additionalClassNames?: string;
};

function Text2({ text, additionalClassNames = "" }: Text2Props) {
  return <Text3 text={text} additionalClassNames={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium h-[14.39px] justify-center leading-[0] text-[12px] text-black top-[690.19px]", additionalClassNames)} />;
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return <Text3 text={text} additionalClassNames={clsx("-translate-y-1/2 absolute flex flex-col font-['DM_Sans:Medium',sans-serif] font-medium justify-center leading-[0] text-[12px] text-black top-[399px] whitespace-nowrap", additionalClassNames)} />;
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("absolute content-stretch flex h-[35.975px] items-center justify-center p-[10px] w-[209.651px]", additionalClassNames)}>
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

export default function DanhSachCacMonAnSauLc() {
  return (
    <div className="bg-white relative size-full" data-name="Danh sách các món ăn sau lọc">
      <div className="absolute contents inset-[22.77%_4.98%_52.06%_1.99%]">
        <div className="absolute bg-[#d9d9d9] inset-[22.77%_4.98%_52.06%_1.99%] rounded-[21px]" />
        <div className="absolute bg-[#d9d9d9] inset-[27.36%_10.36%_61.64%_76.84%] overflow-clip" data-name="play_arrow_filled" />
      </div>
      <DanhSachCacMonAnSauLcIcon />
      <DanhSachCacMonAnSauLcIcon />
      <div className="absolute contents inset-[9.04%_17.51%_85.81%_6.47%]">
        <div className="absolute bg-white border border-black border-solid inset-[9.04%_17.51%_85.81%_6.47%] rounded-[80px]" />
      </div>
      <div className="absolute contents inset-[16.36%_11.44%_78.49%_6.47%]">
        <div className="absolute bg-[#bf6a02] inset-[16.36%_12.69%_78.49%_6.47%] rounded-[80px]" />
        <div className="absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold inset-[17.62%_14.43%_79.86%_9.45%] justify-center leading-[0] not-italic text-[18px] text-white whitespace-nowrap">
          <p className="leading-[normal]">Những công thức bột gạo phổ biến</p>
        </div>
        <div className="absolute inset-[17.51%_11.44%_79.75%_76.57%] overflow-clip" data-name="play_arrow_filled" />
      </div>
      <div className="absolute inset-[10.41%_85.32%_87.19%_9.2%] overflow-clip" data-name="Search">
        <div className="absolute inset-[12.5%]" data-name="Icon">
          <div className="absolute inset-[-7.94%_-7.58%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 18.25">
              <path d={svgPaths.p9b39380} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-center left-[55px] p-[10px] top-[79px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">bột gạo</p>
        </div>
      </div>
      <div className="absolute block cursor-pointer inset-[5.49%_90.55%_91.76%_3.48%] overflow-clip" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[9.84%_4.98%_87.19%_88.56%]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle6} />
      </div>
      <div className="absolute inset-[10.41%_20.15%_87.07%_73.38%]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle7} />
      </div>
      <div className="absolute inset-[22.77%_7.71%_62.93%_5.97%] rounded-[25px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[25px] size-full" src={imgRectangle22} />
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
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[88px] not-italic text-[18px] text-black text-center top-[367px] whitespace-nowrap">
        <p className="leading-[normal]">450.9 Calories</p>
      </div>
      <Heart className="absolute left-[21px] size-[24px] top-[387px]" />
      <Text1 text="200" additionalClassNames="left-[49px]" />
      <Message className="absolute h-[23.709px] left-[88px] overflow-clip top-[387px] w-[25.124px]" />
      <Text1 text="20" additionalClassNames="left-[121px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[322px] not-italic text-[18px] text-black text-center top-[399px] whitespace-nowrap">
        <p className="leading-[normal]">30 phút</p>
      </div>
      <div className="absolute contents left-[8px] top-[320px]">
        <div className="absolute bg-[rgba(217,217,217,0.6)] h-[286px] left-[8px] rounded-[28px] top-[426px] w-[374px]" />
        <Text text="Bánh canh" additionalClassNames="left-[8px] top-[607px]" />
        <Text text="Bánh căn" additionalClassNames="left-[19px] top-[320px]" />
        <Text2 text="200" additionalClassNames="left-[53px] w-[25.285px]" />
        <Text2 text="20" additionalClassNames="left-[129px] w-[16.856px]" />
        <div className="absolute h-[185.007px] left-[33.12px] rounded-[24px] top-[426.16px] w-[328.901px]" data-name="image 37">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage37} />
        </div>
        <Message className="absolute h-[21.323px] left-[91px] overflow-clip top-[681px] w-[26.469px]" />
        <Heart className="absolute h-[21.585px] left-[22px] top-[681px] w-[25.285px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[19.786px] justify-center leading-[0] left-[87.48px] not-italic text-[18px] text-black text-center top-[661.89px] w-[136.958px]">
          <p className="leading-[normal]">450.9 Calories</p>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[19.786px] justify-center leading-[0] left-[311.82px] not-italic text-[18px] text-black text-center top-[683.89px] w-[71.639px]">
          <p className="leading-[normal]">25 phút</p>
        </div>
      </div>
      <div className="absolute inset-[82.72%_10.7%_12.59%_17.16%]" data-name="Pagination List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center relative size-full">
            <Wrapper additionalClassNames="bg-[#14ae5c]">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-none not-italic relative shrink-0 text-[#f5f5f5] text-[16px] whitespace-nowrap">1</p>
            </Wrapper>
            <DanhSachCacMonAnSauLcPaginationPageText text="2" />
            <DanhSachCacMonAnSauLcPaginationPageText text="3" />
            <div className="relative rounded-[8px] shrink-0" data-name="Pagination Gap">
              <div className="flex flex-col items-center justify-center size-full">
                <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative">
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#2d5a27] text-[16px] whitespace-nowrap">...</p>
                </div>
              </div>
            </div>
            <DanhSachCacMonAnSauLcPaginationPageText text="67" />
            <DanhSachCacMonAnSauLcPaginationPageText text="68" />
          </div>
        </div>
      </div>
    </div>
  );
}