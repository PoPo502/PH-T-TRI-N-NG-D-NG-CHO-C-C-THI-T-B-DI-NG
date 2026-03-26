import clsx from "clsx";
import svgPaths from "./svg-vhfdgk7hel";
import imgImage2 from "figma:asset/0daa0648ac691ddd2b8c0e10ccae0fc95383ba65.png";
import imgThitKhoTau21831 from "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png";
import imgImage30 from "figma:asset/4c9882fdfe7a1c054891867f49941d61481b94c8.png";
import imgImage25 from "figma:asset/61106c1943292b3b2f18f7370cebd586b033e10b.png";
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("absolute h-[63px] left-[3px] w-[66px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66 63">
        {children}
      </svg>
    </div>
  );
}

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
    <div className={clsx("absolute content-stretch flex items-center justify-center p-[10px]", additionalClassNames)}>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[264px]">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("absolute content-stretch flex flex-col items-center justify-center left-[19px] p-[10px] w-[33px]", additionalClassNames)}>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black text-center w-full">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}
type Group12HelperProps = {
  additionalClassNames?: string;
};

function Group12Helper({ additionalClassNames = "" }: Group12HelperProps) {
  return (
    <div style={{ "--transform-inner-width": "1180", "--transform-inner-height": "21" } as React.CSSProperties} className={clsx("absolute flex h-[26.312px] items-center justify-center w-0", additionalClassNames)}>
      <div className="flex-none rotate-90">
        <div className="h-0 relative w-[26.312px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.3116 1">
              <line id="Line 1" stroke="var(--stroke-0, black)" x2="26.3116" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function NguyenLiuCnMuaMon1Icon() {
  return (
    <div className="absolute inset-[31.19%_96.49%_68.25%_0.75%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9994 7.21069">
        <path d={svgPaths.p123b5300} fill="var(--fill-0, #FEF7FF)" id="icon" />
      </svg>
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

export default function XemChiTitCongThc() {
  return (
    <div className="bg-white relative size-full" data-name="Xem Chi tiết công thức">
      <div className="absolute left-[17px] overflow-clip size-[24px] top-[36px]" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute bg-white h-[99px] left-[2px] overflow-clip shadow-[0px_-10px_16px_0px_rgba(67,61,55,0.06)] top-[775px] w-[400px]" data-name="Container">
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
      <div className="absolute h-[1305px] left-[3px] top-[92px] w-[399px]">
        <div className="absolute contents left-[220px] top-[577px]">
          <div className="absolute bg-[#bf6a02] h-[45px] left-[220px] rounded-[80px] top-[577px] w-[177px]" />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] left-[303.5px] not-italic text-[20px] text-center text-white top-[600px] w-[131px]">
            <p className="leading-[normal]">Let’s cook</p>
          </div>
          <div className="absolute left-[356px] overflow-clip size-[24px] top-[588px]" data-name="play_arrow_filled">
            <div className="absolute inset-[20.83%_20.83%_20.83%_33.33%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
                <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #FEF7FF)" id="icon" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute contents left-0 top-[-9px]">
          <div className="absolute h-[28.417px] left-[14px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[-9px] w-[366.391px]" data-name="Tên món ăn">
            <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal inset-0 justify-center leading-[0] not-italic text-[0px] text-black">
              <p className="font-['Be_Vietnam_Pro:Medium',sans-serif] text-[24px]">
                <span className="leading-[normal]">{`Tên món `}</span>
                <span className="leading-[normal]">ăn</span>
              </p>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[19.997px] justify-center leading-[0] left-[15px] not-italic text-[15px] text-black top-[39px] w-[225.069px]">
            <p className="leading-[normal]">Tác giả</p>
          </div>
          <div className="absolute h-[87px] left-[6px] top-[111px] w-[381px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 381 87">
              <path d="M0 0H381V87H0V0Z" fill="var(--fill-0, #D9D9D9)" id="Rectangle 1" />
            </svg>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[19.177px] justify-center leading-[0] left-[6px] not-italic text-[14px] text-black top-[222.59px] w-[128px]">
            <p className="leading-[normal]">Đánh giá: 4.8/5</p>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[18.944px] justify-center leading-[0] left-[13px] not-italic text-[14px] text-black top-[120.47px] w-[41.873px]">
            <p className="leading-[normal]">Mô tả</p>
          </div>
          <Group12Helper additionalClassNames="left-[120px] top-[74px]" />
          <Group12Helper additionalClassNames="left-[246.24px] top-[74.14px]" />
          <div className="absolute left-[6px] size-[20.993px] top-[74px]" data-name="image 2">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
          </div>
          <div className="absolute h-[25.259px] left-[354px] overflow-clip top-[74px] w-[25.124px]" data-name="Message">
            <div className="absolute inset-[7.81%_7.81%_10.94%_10.94%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
                <path d={svgPaths.p3ed4bf2} fill="var(--fill-0, #1A1A1A)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="absolute h-[246.29px] left-[0.47px] top-[247.78px] w-[394.064px]" data-name="thit-kho-tau-2-183 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThitKhoTau21831} />
          </div>
          <div className="absolute bg-[rgba(245,91,24,0)] h-[50.518px] left-[160.4px] overflow-clip top-[354.1px] w-[50.248px]" data-name="Play circle">
            <div className="absolute inset-[8.33%]" data-name="Icon">
              <div className="absolute inset-[-4.75%_-4.78%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.8733 46.0986">
                  <g id="Icon">
                    <path d={svgPaths.p14eee000} stroke="var(--stroke-0, #BF6A02)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
                    <path d={svgPaths.p169f4200} stroke="var(--stroke-0, #BF6A02)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute contents left-0 top-[407.08px]" data-name="Nguyên liệu cần mua món 1">
            <NguyenLiuCnMuaMon1Icon />
            <NguyenLiuCnMuaMon1Icon />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[288.46px] not-italic text-[24px] text-black text-center top-[545.82px] whitespace-nowrap">
              <p className="leading-[normal]">3</p>
            </div>
            <div className="absolute h-[26px] left-[253px] top-[533px] w-[20px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 26">
                <ellipse cx="10" cy="13" fill="var(--fill-0, #FF7043)" id="Ellipse 1" rx="10" ry="13" />
              </svg>
            </div>
            <div className="absolute h-[25px] left-[302px] top-[533px] w-[20px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 25">
                <path d={svgPaths.p21b43a00} fill="var(--fill-0, #FF7043)" id="Ellipse 2" />
              </svg>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[311.5px] not-italic text-[24px] text-center text-white top-[544px] whitespace-nowrap">
              <p className="leading-[normal]">+</p>
            </div>
            <div className="absolute h-[18px] left-[266px] top-[561px] w-[14px]" />
            <div className="absolute contents inset-[40.59%_3.76%_51.91%_0]">
              <div className="absolute inset-[40.59%_3.76%_51.91%_1.39%]" />
              <div className="absolute inset-[40.59%_5.16%_51.91%_0]" />
            </div>
            <div className="absolute h-[32px] left-[319.96px] top-[576.82px] w-[58px]" />
            <div className="absolute h-[36px] left-[56.96px] top-[524.82px] w-[174px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 174 36">
                <path d={svgPaths.p1c28b180} fill="var(--fill-0, #D9D9D9)" id="Rectangle 43" />
              </svg>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[30px] justify-center leading-[0] left-[77.96px] not-italic text-[16px] text-black top-[543.82px] w-[162px]">
              <p className="leading-[normal]">{`Số khẩu phần ăn `}</p>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[34px] not-italic text-[14px] text-black top-[86px] whitespace-nowrap">
            <p className="leading-[normal]">120 phút</p>
          </div>
          <div className="absolute contents left-[152px] top-[70px]">
            <div className="absolute left-[304px] size-[28px] top-[70px]" data-name="image 30">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage30} />
            </div>
            <Heart className="absolute block cursor-pointer left-[257px] size-[24px] top-[74px]" />
            <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] justify-center leading-[0] left-[152px] not-italic text-[14px] text-black top-[86px] whitespace-nowrap">
              <p className="leading-[normal]">Trung bình</p>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] h-[17px] justify-center leading-[0] left-[262.5px] not-italic text-[24px] text-center text-white top-[545.5px] w-[11px]">
          <p className="leading-[normal]">-</p>
        </div>
        <div className="absolute contents left-[-9px] top-[828px]">
          <Wrapper additionalClassNames="top-[957px]">
            <g id="Frame 132">
              <ellipse cx="33" cy="31.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 5" rx="23" ry="21.5" />
            </g>
          </Wrapper>
          <Text text="2" additionalClassNames="top-[902px]" />
          <div className="absolute bg-[#d9d9d9] h-[43px] left-[77px] rounded-[16px] top-[1038px] w-[273px]" />
          <Text text="5" additionalClassNames="top-[1103px]" />
          <Text text="3" additionalClassNames="top-[966px]" />
          <Text text="4" additionalClassNames="top-[1035px]" />
          <div className="absolute bg-[#d9d9d9] h-[43px] left-[77px] rounded-[16px] top-[902px] w-[273px]" />
          <div className="absolute contents left-[88px] top-[1110px]">
            <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[88px] not-italic text-[16px] text-black top-[1129px] w-[264px]">
              <p className="leading-[normal]">Nêm nếm lại gia vị, kho đến khi thịt mềm và sánh lại thì tắt bếp</p>
            </div>
          </div>
          <div className="absolute bg-[#ccb6b6] h-[350px] left-[-9px] rounded-[16px] top-[828px] w-[405px]" />
          <Wrapper additionalClassNames="top-[890px]">
            <g id="Frame 129">
              <ellipse cx="33" cy="31.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 4" rx="23" ry="21.5" />
            </g>
          </Wrapper>
          <Wrapper additionalClassNames="top-[1025px]">
            <g id="Frame 134">
              <ellipse cx="33" cy="31.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 6" rx="23" ry="21.5" />
            </g>
          </Wrapper>
          <Wrapper additionalClassNames="top-[1093px]">
            <g id="Frame 143">
              <ellipse cx="33" cy="31.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 6" rx="23" ry="21.5" />
            </g>
          </Wrapper>
          <div className="absolute content-stretch flex flex-col items-start left-[68px] p-[10px] top-[837px] w-[291px]">
            <div className="bg-[#d9d9d9] h-[43px] rounded-[16px] shrink-0 w-full" />
          </div>
          <Text1 text="Rửa sạch thịt, cắt miếng vừa ăn, luộc và bóc sạch vỏ trứng" additionalClassNames="left-[80px] top-[841px]" />
          <Text1 text="Thêm nước dừa, cho trứng vào và cho nhỏ lửa từ 45 - 60p" additionalClassNames="left-[78px] top-[1031px]" />
          <div className="absolute h-[43px] left-[13px] top-[847px] w-[46px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 43">
              <ellipse cx="23" cy="21.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 3" rx="23" ry="21.5" />
            </svg>
          </div>
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[36px] not-italic text-[20px] text-black text-center top-[868px] whitespace-nowrap">
            <p className="leading-[normal]">1</p>
          </div>
          <div className="absolute bg-[#d9d9d9] h-[65px] left-[78px] rounded-[16px] top-[955px] w-[274px]" />
          <div className="absolute bg-[#d9d9d9] h-[54px] left-[80px] rounded-[16px] top-[1102px] w-[275px]" />
          <div className="absolute contents left-[92px] top-[961px]">
            <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[92px] not-italic text-[16px] text-black top-[989.5px] w-[253px]">
              <p className="leading-[normal]">Thắng đường tới màu cánh gián để làm nước màu sau đó cho thịt vào đảo tới khi săn lại</p>
            </div>
          </div>
          <div className="absolute contents left-[91px] top-[905px]">
            <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[91px] not-italic text-[16px] text-black top-[924px] w-[264px]">
              <p className="leading-[normal]">Ướp thịt với nước mắm, đường, tiêu, hành tỏi khoảng 30p</p>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[-10px] top-[775px]">
          <div className="absolute bg-[#ccb6b6] h-[44px] left-[-10px] rounded-[12px] top-[775px] w-[405px]" />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:SemiBold',sans-serif] h-[14.161px] justify-center leading-[0] left-[197.81px] not-italic text-[24px] text-black text-center top-[797.08px] w-[365.625px]">
            <p className="leading-[normal]">Các bước thực hiện</p>
          </div>
        </div>
        <div className="absolute h-[73px] left-0 overflow-clip top-[613px] w-[405px]">
          <div className="absolute h-[73px] left-0 overflow-clip top-0 w-[405px]">
            <div className="absolute bg-[#f5f5f5] h-[83px] left-0 top-0 w-[203px]" />
            <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Regular',sans-serif] justify-center leading-[0] left-[39px] not-italic text-[20px] text-black top-[34.5px] whitespace-nowrap">
              <p className="leading-[normal]">Nguyên liệu</p>
            </div>
            <div className="absolute h-[83px] left-[201px] overflow-clip top-0 w-[204px]">
              <div className="-translate-y-1/2 absolute flex flex-col font-['Be_Vietnam_Pro:Regular',sans-serif] justify-center leading-[0] left-[64px] not-italic text-[20px] text-black top-[34.5px] whitespace-nowrap">
                <p className="leading-[normal]">Dinh dưỡng</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[9.701px] items-center justify-center left-[3px] top-[606.68px] w-[393px]" style={{ "--transform-inner-width": "1180", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="-scale-y-100 flex-none rotate-[-0.71deg]">
            <div className="h-[4.851px] relative w-[392.97px]">
              <div className="absolute inset-[-10.31%_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 392.982 5.85082">
                  <path d={svgPaths.p21a37700} id="Line 17" stroke="var(--stroke-0, black)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[39px] top-[709px]">
          <div className="absolute bg-[#e4d8c8] h-[45px] left-[39px] rounded-[80px] top-[709px] w-[278px]" />
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] left-[170.15px] not-italic text-[20px] text-black text-center top-[732px] w-[205.751px]">
            <p className="leading-[normal]">Danh sách mua sắm</p>
          </div>
          <div className="absolute left-[273px] size-[32px] top-[714px]" data-name="image 25">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage25} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[0.5px] items-center justify-center left-[6px] top-[685.5px] w-[390px]" style={{ "--transform-inner-width": "1180", "--transform-inner-height": "21" } as React.CSSProperties}>
          <div className="flex-none rotate-[0.07deg]">
            <div className="h-0 relative w-[390px]">
              <div className="absolute inset-[-0.5px_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 390 1">
                  <path d="M0 0.5H390" id="Line 18" stroke="var(--stroke-0, black)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}