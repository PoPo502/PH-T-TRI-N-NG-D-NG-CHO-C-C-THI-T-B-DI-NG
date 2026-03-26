import clsx from "clsx";
import svgPaths from "./svg-76r60eu7ys";
import imgImage23 from "figma:asset/631569a4ba7cf06629e8a1d8a3f1a23c37ccfa99.png";
type GiHangImageImageProps = {
  additionalClassNames?: string;
};

function GiHangImageImage({ additionalClassNames = "" }: GiHangImageImageProps) {
  return (
    <div className={clsx("absolute aspect-[512/512] left-[94.03%] right-[0.75%]", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage23} />
    </div>
  );
}

function GiHangIcon() {
  return (
    <div className="absolute inset-[0.57%_95.27%_97.83%_1.99%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
        <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #FEF7FF)" id="icon" />
      </svg>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className={clsx("absolute bg-[#8e8e93] border border-black border-solid h-[32px] overflow-clip w-[108px]", additionalClassNames)}>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[22px] justify-center leading-[0] left-[18px] not-italic text-[20px] text-white top-[17px] w-[89px]">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}

function Helper3() {
  return (
    <div className="absolute inset-[30%_26.27%_5%_59.74%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5385 26">
        <ellipse cx="10.7692" cy="13" fill="var(--fill-0, #FF7043)" id="Ellipse 1" rx="10.7692" ry="13" />
      </svg>
    </div>
  );
}

function Helper2() {
  return (
    <div className="absolute inset-[30%_1.95%_5%_85.06%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 26">
        <ellipse cx="10" cy="13" fill="var(--fill-0, #FF7043)" id="Ellipse 1" rx="10" ry="13" />
      </svg>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="absolute h-[25px] left-[99px] overflow-clip top-[15px] w-[35px]">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] justify-center leading-[0] left-[18px] not-italic text-[20px] text-black top-[10.5px] whitespace-nowrap">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}
type Helper1Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper1({ text, text1, additionalClassNames = "" }: Helper1Props) {
  return (
    <div className={clsx("absolute overflow-clip", additionalClassNames)}>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] justify-center leading-[normal] left-0 not-italic text-[20px] text-black top-[29px] whitespace-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}
type HelperProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper({ text, text1, additionalClassNames = "" }: HelperProps) {
  return (
    <div className={clsx("absolute overflow-clip", additionalClassNames)}>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[54px] justify-center leading-[normal] left-0 not-italic text-[20px] text-black top-[29px] w-[143px]">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}

export default function GiHang() {
  return (
    <div className="bg-white relative size-full" data-name="Giỏ hàng">
      <GiHangIcon />
      <GiHangIcon />
      <div className="absolute inset-[5.03%_18.16%_91.88%_16.17%] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" data-name="Tên món ăn" />
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal inset-[14.07%_10.45%_82.84%_13.93%] justify-center leading-[0] not-italic text-[22px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">GGiõ vào tên các nguyên liệu</p>
      </div>
      <div className="absolute block cursor-pointer inset-[2.86%_89.05%_94.39%_4.98%] overflow-clip" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <Helper text="Nguyên liệu 1" text1="&nbsp;" additionalClassNames="inset-[15.68%_60.2%_79.75%_4.23%]" />
      <div className="absolute bg-[#ff7043] inset-[9.38%_52.99%_86.73%_4.23%]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[56px] justify-center leading-[0] left-[17px] not-italic text-[20px] text-black top-[95px] w-[211px]">
        <p className="leading-[normal]">Giỏ hàng của bạn</p>
      </div>
      <div className="absolute inset-[18.19%_22.89%_78.03%_18.41%] overflow-clip">
        <div className="absolute h-[71px] left-[156px] top-[20px] w-[120px]" />
      </div>
      <Helper1 text="Nguyên liệu 3" text1="&nbsp;" additionalClassNames="inset-[21.85%_60.2%_73.57%_4.23%]" />
      <div className="absolute inset-[27.8%_60.2%_67.62%_4.23%] overflow-clip">
        <Helper text="Nguyên liệu E" text1="&nbsp;" additionalClassNames="inset-0" />
      </div>
      <div className="absolute inset-[14.42%_9.7%_81.01%_51.99%] overflow-clip">
        <div className="absolute h-[28px] left-[106px] top-[8px] w-[37px]" />
        <Helper2 />
        <Text text="2" />
        <div className="absolute h-[18px] left-[92px] overflow-clip top-[17px] w-[14px]">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[24px] text-center text-white top-[9px] w-[18px]">
            <p className="leading-[normal]">jhhf</p>
          </div>
          <div className="absolute h-[15px] left-[2px] top-px w-[17px]" />
          <div className="absolute left-[3px] size-[16px] top-0" />
        </div>
        <Helper3 />
        <div className="absolute bottom-0 flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[61.69%] not-italic right-[28.57%] text-[24px] text-black text-center top-1/4 whitespace-nowrap">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-[22.5%_3.25%_2.5%_87.01%] justify-center leading-[0] not-italic text-[24px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">+</p>
        </div>
      </div>
      <div className="absolute inset-[20.48%_9.7%_74.83%_51.99%] overflow-clip">
        <div className="absolute h-[28px] left-[106px] top-[8px] w-[37px]" />
        <div className="absolute inset-[30%_1.95%_5%_85.06%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 26.65">
            <ellipse cx="10" cy="13.325" fill="var(--fill-0, #FF7043)" id="Ellipse 1" rx="10" ry="13.325" />
          </svg>
        </div>
        <Text text="2" />
        <div className="absolute h-[18px] left-[92px] overflow-clip top-[17px] w-[14px]">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[24px] text-center text-white top-[9px] w-[18px]">
            <p className="leading-[normal]">jhhf</p>
          </div>
          <div className="absolute h-[15px] left-[2px] top-px w-[17px]" />
          <div className="absolute left-[3px] size-[16px] top-0" />
        </div>
        <div className="absolute inset-[30%_26.27%_5%_59.74%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5385 26.65">
            <ellipse cx="10.7692" cy="13.325" fill="var(--fill-0, #FF7043)" id="Ellipse 1" rx="10.7692" ry="13.325" />
          </svg>
        </div>
        <div className="absolute bottom-0 flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[61.69%] not-italic right-[28.57%] text-[24px] text-black text-center top-1/4">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-[22.5%_3.25%_2.5%_87.01%] justify-center leading-[0] not-italic text-[24px] text-black text-center">
          <p className="leading-[normal]">+</p>
        </div>
      </div>
      <div className="absolute inset-[26.54%_9.7%_68.88%_51.99%] overflow-clip">
        <div className="absolute h-[28px] left-[106px] top-[8px] w-[37px]" />
        <Helper2 />
        <Text text="2" />
        <div className="absolute h-[18px] left-[92px] overflow-clip top-[17px] w-[14px]">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[24px] text-center text-white top-[9px] w-[18px]">
            <p className="leading-[normal]">jhhf</p>
          </div>
          <div className="absolute h-[15px] left-[2px] top-px w-[17px]" />
          <div className="absolute left-[3px] size-[16px] top-0" />
        </div>
        <Helper3 />
        <div className="absolute bottom-0 flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[61.69%] not-italic right-[28.57%] text-[24px] text-black text-center top-1/4 whitespace-nowrap">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-[22.5%_3.25%_2.5%_87.01%] justify-center leading-[0] not-italic text-[24px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">+</p>
        </div>
      </div>
      <div className="absolute inset-[32.27%_9.7%_63.16%_51.99%] overflow-clip">
        <div className="absolute h-[28px] left-[106px] top-[8px] w-[37px]" />
        <Helper2 />
        <Text text="2" />
        <div className="absolute h-[18px] left-[92px] overflow-clip top-[17px] w-[14px]">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[24px] text-center text-white top-[9px] w-[18px]">
            <p className="leading-[normal]">jhhf</p>
          </div>
          <div className="absolute h-[15px] left-[2px] top-px w-[17px]" />
          <div className="absolute left-[3px] size-[16px] top-0" />
        </div>
        <Helper3 />
        <div className="absolute bottom-0 flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[61.69%] not-italic right-[28.57%] text-[24px] text-black text-center top-1/4 whitespace-nowrap">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-[22.5%_3.25%_2.5%_87.01%] justify-center leading-[0] not-italic text-[24px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">+</p>
        </div>
      </div>
      <div className="absolute inset-[37.99%_9.95%_57.44%_51.74%] overflow-clip">
        <div className="absolute h-[28px] left-[106px] top-[8px] w-[37px]" />
        <Helper2 />
        <Text text="2" />
        <div className="absolute h-[18px] left-[92px] overflow-clip top-[17px] w-[14px]">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[16px] justify-center leading-[0] left-[10px] not-italic text-[24px] text-center text-white top-[9px] w-[18px]">
            <p className="leading-[normal]">jhhf</p>
          </div>
          <div className="absolute h-[15px] left-[2px] top-px w-[17px]" />
          <div className="absolute left-[3px] size-[16px] top-0" />
        </div>
        <Helper3 />
        <div className="absolute bottom-0 flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[61.69%] not-italic right-[28.57%] text-[24px] text-black text-center top-1/4 whitespace-nowrap">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-[22.5%_3.25%_2.5%_87.01%] justify-center leading-[0] not-italic text-[24px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">+</p>
        </div>
      </div>
      <div className="absolute bg-white inset-[88.44%_0_0.23%_0] overflow-clip shadow-[0px_-10px_16px_0px_rgba(67,61,55,0.06)]" data-name="Container">
        <div className="-translate-x-1/2 absolute content-stretch flex gap-[50px] items-center justify-center left-1/2 top-[16px]" data-name="Container">
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Home">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Fork & Knife-filled">
              <div className="absolute inset-[12.45%_15.63%_9.37%_12.5%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.25 18.7622">
                  <path d={svgPaths.p19ea5130} fill="var(--fill-0, #808080)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#808080] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Công thức
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Saved">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Basket">
              <div className="absolute inset-[4.69%_4.69%_14.06%_4.67%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.752 19.4997">
                  <path d={svgPaths.p144e0700} fill="var(--fill-0, #B3B3B3)" id="Vector" stroke="var(--stroke-0, #F58700)" />
                </svg>
              </div>
            </div>
            <p className="font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#ff8d28] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
              Mua sắm
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Saved">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Heart">
              <div className="absolute inset-[10.94%_4.69%]" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.75 18.7504">
                  <path d={svgPaths.p3782ba70} fill="var(--fill-0, #B3B3B3)" id="Vector" />
                </svg>
              </div>
            </div>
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
      <Helper1 text="Nguyên liệu N" text1="&nbsp;" additionalClassNames="inset-[33.98%_60.2%_61.44%_4.23%]" />
      <Helper1 text="Nguyên liệu A" text1="&nbsp;" additionalClassNames="inset-[40.39%_60.2%_55.03%_4.23%]" />
      <GiHangImageImage additionalClassNames="top-[141px]" />
      <GiHangImageImage additionalClassNames="top-[192px]" />
      <GiHangImageImage additionalClassNames="top-[247px]" />
      <GiHangImageImage additionalClassNames="top-[298px]" />
      <GiHangImageImage additionalClassNames="top-[352px]" />
      <Text1 text="35.000" additionalClassNames="left-[160px] top-[136px]" />
      <Text1 text="35.000" additionalClassNames="left-[160px] top-[244px]" />
      <Text1 text="250.000" additionalClassNames="left-[161px] top-[298px]" />
      <Text1 text="20.000" additionalClassNames="left-[160px] top-[350px]" />
      <Text1 text="36.000" additionalClassNames="left-[161px] top-[192px]" />
      <div className="absolute h-[117px] left-[-20px] top-[373px] w-[188px]" />
      <div className="absolute h-[68px] left-[108px] overflow-clip top-[409px] w-[186px]">
        <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[117px] justify-center leading-[normal] left-0 not-italic text-[20px] text-black top-[45.5px] w-[162px] whitespace-pre-wrap">
          <p className="mb-0">{`Tổng `}</p>
          <p>&nbsp;</p>
        </div>
        <div className="absolute bg-[#8e8e93] border border-black border-solid h-[52px] left-[72px] overflow-clip top-[11px] w-[112px]">
          <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[22px] justify-center leading-[0] left-[18px] not-italic text-[20px] text-white top-[17px] w-[89px]">
            <p className="leading-[normal]">376.000</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[48px] left-[91px] top-[595px] w-[118px]" />
      <div className="absolute bg-[#ff7043] h-[82px] left-0 top-[691px] w-[399px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] justify-center leading-[0] left-[221px] not-italic text-[36px] text-white top-[730.5px] w-[207px]">
        <p className="leading-[normal]">376.000 đ</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam:Medium',sans-serif] h-[63px] justify-center leading-[0] left-[3px] not-italic text-[36px] text-white top-[730.5px] w-[198px]">
        <p className="leading-[normal]">Thanh toán</p>
      </div>
    </div>
  );
}