import svgPaths from "./svg-uchmri6d2d";
import img3DAvatars24 from "figma:asset/447dffecb39241368aea1a19b6a61652750c7316.png";
import imgImage39 from "figma:asset/f12f70c5a4e4b33a0efe42771912af686db1e4a7.png";
import imgImage40 from "figma:asset/e69b9182cc2a42049ed7adfa6a4a5c4411f8e434.png";

export default function ProfileBnThan() {
  return (
    <div className="bg-white relative size-full" data-name="Profile bản thân">
      <div className="absolute h-[130px] left-0 top-0 w-[402px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 402 130">
          <path d={svgPaths.p387c2780} fill="var(--fill-0, #2AD2C1)" id="Rectangle 17" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[111.5px] not-italic text-[16px] text-black text-center top-[251px] whitespace-nowrap">
        <p className="leading-[normal]">
          0<br aria-hidden="true" />
          Đã lưu
        </p>
      </div>
      <div className="absolute contents left-[89px] top-[65px]">
        <div className="absolute h-[105px] left-[149px] top-[65px] w-[104px]" data-name="3D Avatars / 24">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3DAvatars24} />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[197.5px] not-italic text-[27px] text-black text-center top-[201.5px] whitespace-nowrap">
          <p className="leading-[normal]">Nguyễn Khắc Trí</p>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[197.5px] not-italic text-[16px] text-black text-center top-[251px] whitespace-nowrap">
          <p className="leading-[normal] whitespace-pre">
            0<br aria-hidden="true" />
            {` Đánh giá`}
          </p>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] left-[294px] not-italic text-[16px] text-black text-center top-[251px] whitespace-nowrap">
          <p className="leading-[normal] whitespace-pre">
            0<br aria-hidden="true" />
            {` Bình luận`}
          </p>
        </div>
      </div>
      <div className="absolute h-[233px] left-px opacity-70 top-[290px] w-[401px]" data-name="image 39">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage39} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[202.5px] not-italic text-[20px] text-black text-center top-[407px] whitespace-nowrap">
        <p className="leading-[normal]">Bài viết của tôi</p>
      </div>
      <div className="absolute h-[268px] left-px top-[558px] w-[401px]" data-name="image 40">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage40} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[211px] not-italic text-[20px] text-center text-white top-[685px] whitespace-nowrap">
        <p className="leading-[normal]">Cộng đồng người dùng</p>
      </div>
      <div className="absolute block cursor-pointer left-[13px] overflow-clip size-[24px] top-[94px]" data-name="Arrow">
        <div className="absolute inset-[17.18%_10.94%_17.18%_10.93%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7509 15.7539">
            <path d={svgPaths.p596a600} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[10.76%_7.53%_86.93%_87.06%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.746 20.25">
          <path d={svgPaths.p1f429800} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}