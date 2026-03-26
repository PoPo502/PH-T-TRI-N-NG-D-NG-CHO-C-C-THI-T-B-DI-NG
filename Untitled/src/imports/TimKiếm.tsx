import svgPaths from "./svg-p83a0zvkcv";
import imgRectangle6 from "figma:asset/a802a8947a870f78726559a35594ed352a5d5ffe.png";

function TimKimIcon() {
  return (
    <div className="absolute inset-[0.57%_95.27%_97.83%_1.99%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
        <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #FEF7FF)" id="icon" />
      </svg>
    </div>
  );
}

export default function TimKim() {
  return (
    <div className="bg-white relative size-full" data-name="Tìm kiếm">
      <TimKimIcon />
      <TimKimIcon />
      <div className="absolute inset-[8.24%_15.17%_88.67%_19.15%] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" data-name="Tên món ăn">
        <div className="absolute flex flex-col font-['Be_Vietnam_Pro:Medium',sans-serif] inset-0 justify-center leading-[0] not-italic text-[24px] text-black">
          <p className="leading-[normal]">Danh sách công thức</p>
        </div>
      </div>
      <div className="absolute contents inset-[13.16%_11.94%_81.69%_6.47%]">
        <div className="absolute bg-white border border-black border-solid inset-[13.16%_11.94%_81.69%_6.47%] rounded-[80px]" />
      </div>
      <div className="absolute inset-[14.53%_85.82%_83.07%_8.71%] overflow-clip" data-name="Search">
        <div className="absolute inset-[12.5%]" data-name="Icon">
          <div className="absolute inset-[-7.94%_-7.58%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 18.25">
              <path d={svgPaths.p9b39380} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-center left-[50px] p-[10px] top-[112px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">Gõ vào tên các nguyên liệu</p>
        </div>
      </div>
      <div className="absolute block cursor-pointer inset-[5.49%_90.55%_91.76%_3.48%] overflow-clip" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[14.07%_3.23%_82.95%_90.8%]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle6} />
      </div>
      <div className="absolute inset-[24.83%_38.56%_71.62%_26.87%]">
        <div className="absolute bg-[#bf6a02] inset-[0_17.29%_0_0] rounded-[80px]" />
        <div className="absolute inset-[24.44%_0_22.22%_88.79%] overflow-clip" data-name="play_arrow_filled" />
        <div className="absolute aspect-[24/24] left-[59.71%] overflow-clip right-[23.02%] top-[3px]" data-name="mingcute:down-fill">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Group">
              <g id="Vector" />
              <path clipRule="evenodd" d={svgPaths.p3aebcc00} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector_2" />
            </g>
          </svg>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[45.5px] not-italic text-[22px] text-center text-white top-[15.5px] whitespace-nowrap">
          <p className="leading-[normal]">Dễ</p>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-center left-[9px] p-[10px] top-[208px] w-[89px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">Độ khó</p>
        </div>
      </div>
    </div>
  );
}