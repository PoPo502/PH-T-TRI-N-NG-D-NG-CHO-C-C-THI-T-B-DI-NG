export default function ChnhSaBinhLun() {
  return (
    <div className="bg-white relative rounded-[16px] shadow-[0px_0px_0px_0px_rgba(0,0,0,0.25)] size-full" data-name="Chỉnh sửa bình luận">
      <div className="absolute contents left-0 top-0">
        <div className="absolute bg-white h-[191px] left-0 rounded-[24px] top-0 w-[354px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[176px] not-italic text-[15px] text-black text-center top-[32px] whitespace-nowrap">
          <p className="leading-[normal]">Chỉnh sửa bình luận</p>
        </div>
        <div className="absolute bg-[#d9d9d9] h-[54px] left-[23px] rounded-[16px] top-[73px] w-[318px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[58.5px] not-italic text-[#8e8e93] text-[12px] text-center top-[91.5px] whitespace-nowrap">
          <p className="leading-[normal]">OK em</p>
        </div>
        <div className="absolute bg-[#0040ff] h-[25px] left-[275px] rounded-[16px] top-[143px] w-[66px]" />
        <p className="absolute font-['DM_Sans:Medium','Noto_Sans:Medium',sans-serif] font-medium leading-[1.4] left-[297px] text-[12px] text-white top-[147px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`Gửi `}</p>
      </div>
    </div>
  );
}