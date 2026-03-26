import clsx from "clsx";
import imgThitKhoTau21834 from "figma:asset/0069f40b2158ee4bc7de727102b507ceca4f5d2a.png";
import imgImage6 from "figma:asset/6a33702021ec7949d140ca2aa678f405d9c8223b.png";
type ChDXemToanManHinhHelperProps = {
  additionalClassNames?: string;
};

function ChDXemToanManHinhHelper({ children, additionalClassNames = "" }: React.PropsWithChildren<ChDXemToanManHinhHelperProps>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center top-[120px]", additionalClassNames)}>
      <div className="flex-none rotate-90">{children}</div>
    </div>
  );
}

export default function ChDXemToanManHinh() {
  return (
    <div className="bg-black relative size-full" data-name="Chế độ xem toàn màn hình">
      <ChDXemToanManHinhHelper additionalClassNames="h-[634px] left-[3px] w-[396px]">
        <div className="h-[396px] relative w-[634px]" data-name="thit-kho-tau-2-183 4">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThitKhoTau21834} />
        </div>
      </ChDXemToanManHinhHelper>
      <div className="absolute flex h-[596px] items-center justify-center left-[3px] top-[134px] w-[42px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-[42px] relative w-[596px]" data-name="Progress bar">
            <div className="-translate-y-1/2 absolute bg-[#8e8e93] h-[6px] left-[16px] right-[16px] rounded-[3px] top-[calc(50%+1px)]" data-name="Track">
              <div className="-translate-y-1/2 absolute bg-black left-0 rounded-[3px] size-[6px] top-1/2" data-name="Filled" />
            </div>
          </div>
        </div>
      </div>
      <ChDXemToanManHinhHelper additionalClassNames="left-[12px] size-[24px]">
        <div className="overflow-clip relative size-[24px]" data-name="play_arrow_filled">
          <div className="absolute inset-[20.83%_20.83%_20.83%_33.33%]" data-name="icon">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
              <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #1D1B20)" id="icon" />
            </svg>
          </div>
        </div>
      </ChDXemToanManHinhHelper>
      <div className="absolute flex items-center justify-center left-[9px] size-[23px] top-[720px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="relative size-[23px]" data-name="image 6">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
          </div>
        </div>
      </div>
    </div>
  );
}