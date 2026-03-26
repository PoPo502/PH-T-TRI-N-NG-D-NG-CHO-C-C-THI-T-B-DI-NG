import clsx from "clsx";
import svgPaths from "./svg-9xh4aibjiq";
import imgRectangle33 from "figma:asset/6390c4df5b9668da8b88d7de3be6af6ff9100f53.png";
type BLcSearchProps = {
  additionalClassNames?: string;
};

function BLcSearch({ additionalClassNames = "" }: BLcSearchProps) {
  return (
    <div className={clsx("absolute overflow-clip", additionalClassNames)}>
      <div className="absolute inset-[12.5%]" data-name="Icon">
        <div className="absolute inset-[-7.94%_-7.58%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 18.25">
            <path d={svgPaths.p9b39380} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </svg>
        </div>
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
    <div className={clsx("absolute content-stretch flex items-center justify-center left-[36px] p-[10px]", additionalClassNames)}>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}

export default function BLc() {
  return (
    <div className="bg-white relative size-full" data-name="bộ lọc">
      <div className="absolute bg-[#d9d9d9] inset-[2.06%_7.21%_2.63%_7.46%] rounded-[37px]" />
      <div className="absolute inset-[3.43%_82.84%_93.94%_11.44%]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle33} />
      </div>
      <div className="absolute bg-[#d9d9d9] inset-[4.58%_26.12%_91.65%_36.07%]" />
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal inset-[3.2%_37.81%_93.71%_38.06%] justify-center leading-[0] not-italic text-[22px] text-black text-center whitespace-nowrap">
        <p className="leading-[normal]">Sàng Lọc</p>
      </div>
      <div className="absolute bg-[#d9d9d9] inset-[13.04%_41.54%_83.41%_13.18%]" />
      <Text text="Hiển thị các món có:" additionalClassNames="top-[120px]" />
      <Text text="Hiển thị các món không có:" additionalClassNames="top-[228px]" />
      <div className="absolute content-stretch flex items-center justify-center left-[38px] p-[10px] top-[348px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">Chọn chế độ ăn</p>
        </div>
      </div>
      <div className="absolute contents inset-[17.85%_9.7%_77%_9.45%]">
        <div className="absolute bg-white border border-black border-solid inset-[17.85%_9.7%_77%_9.45%] rounded-[80px]" />
      </div>
      <div className="absolute contents inset-[30.43%_9.7%_64.42%_9.45%]">
        <div className="absolute bg-white border border-black border-solid inset-[30.43%_9.7%_64.42%_9.45%] rounded-[80px]" />
        <div className="absolute inset-[31.69%_23.99%_65.56%_66.03%] overflow-clip" data-name="play_arrow_filled" />
      </div>
      <div className="absolute contents inset-[82.72%_32.84%_13.39%_36.07%]">
        <div className="absolute bg-[#bf6a02] inset-[82.72%_32.84%_13.39%_36.07%] rounded-[80px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[210.55px] not-italic text-[18px] text-center text-white top-[740px] w-[78.252px]">
          <p className="leading-[normal]">Tìm kiếm</p>
        </div>
      </div>
      <BLcSearch additionalClassNames="inset-[19.22%_82.84%_78.38%_11.69%]" />
      <BLcSearch additionalClassNames="inset-[31.69%_83.08%_65.9%_11.44%]" />
      <div className="absolute content-stretch flex items-center justify-center left-[69px] p-[10px] top-[156px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">Gõ vào tên các nguyên liệu</p>
        </div>
      </div>
      <div className="absolute content-stretch flex h-[46px] items-center justify-center left-[67px] p-[10px] top-[265px] w-[258px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
          <p className="leading-[normal]">Gõ vào tên các nguyên liệu</p>
        </div>
      </div>
      <div className="absolute inset-[40.39%_15.17%_56.06%_50.25%]">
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
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[45.5px] not-italic text-[18px] text-center text-white top-[15.5px] whitespace-nowrap">
          <p className="leading-[normal]">Ăn chay</p>
        </div>
      </div>
    </div>
  );
}