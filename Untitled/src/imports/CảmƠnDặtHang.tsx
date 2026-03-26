import imgImage43 from "figma:asset/7c8e10b95ecdbd085fcce67fdcfb47dd08503b88.png";

export default function CmnDtHang() {
  return (
    <div className="bg-[#f4eade] relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0.25)] size-full" data-name="Cảm ơn đặt hàng">
      <div className="absolute left-[153px] size-[95px] top-[23px]" data-name="image 43">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage43} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] left-[210px] not-italic text-[25px] text-black text-center top-[165px] whitespace-nowrap">
        <p className="leading-[normal]">Cảm ơn bạn đã đặt hàng</p>
      </div>
    </div>
  );
}