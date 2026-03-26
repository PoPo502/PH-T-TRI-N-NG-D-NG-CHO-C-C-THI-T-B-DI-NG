export default function XacNhnXoaDanhGia() {
  return (
    <div className="bg-white relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0.25)] size-full" data-name="Xác nhận xóa đánh giá">
      <div className="absolute contents left-[94px] top-[23px]">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[176.5px] not-italic text-[15px] text-black text-center top-[32px] whitespace-nowrap">
          <p className="leading-[normal]">Xác nhận xóa đánh giá</p>
        </div>
      </div>
      <div className="absolute bg-[#14ae5c] h-[25px] left-[61px] rounded-[16px] top-[67px] w-[66px]" />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[74px] text-[12px] text-white top-[71px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Đồng ý
      </p>
      <div className="absolute bg-[#ff383c] h-[25px] left-[226px] rounded-[16px] top-[67px] w-[66px]" />
      <p className="absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[242px] text-[12px] text-white top-[71px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Thoát
      </p>
    </div>
  );
}