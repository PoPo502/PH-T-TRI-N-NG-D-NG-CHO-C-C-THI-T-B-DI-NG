import clsx from "clsx";
import imgImage23 from "figma:asset/61106c1943292b3b2f18f7370cebd586b033e10b.png";

function Container({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type ImageImageProps = {
  additionalClassNames?: string;
};

function ImageImage({ additionalClassNames = "" }: ImageImageProps) {
  return (
    <div className={clsx("absolute size-[22px]", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage23} />
    </div>
  );
}
type TextText1Props = {
  text: string;
  additionalClassNames?: string;
};

function TextText1({ text, additionalClassNames = "" }: TextText1Props) {
  return (
    <div className={clsx("absolute content-stretch flex h-[20px] items-start", additionalClassNames)}>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <div className={clsx("absolute h-[24px] left-0 top-0", additionalClassNames)}>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.93px] whitespace-nowrap">{text}</p>
    </div>
  );
}

export default function DanhSachMuaSmTheoMon() {
  return (
    <div className="bg-white relative size-full" data-name="Danh sách mua sắm theo món">
      <div className="absolute content-stretch flex flex-col inset-[15.86%_11.33%_58.74%_3.94%] items-start" data-name="Container">
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Thịt ba chỉ" additionalClassNames="w-[75.733px]" />
            <TextText1 text="800g" additionalClassNames="left-[312.85px] top-[3.2px] w-[30.883px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Trứng" additionalClassNames="w-[42.417px]" />
            <TextText1 text="6 quả" additionalClassNames="left-[309.07px] top-[3.2px] w-[34.667px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Nước dừa" additionalClassNames="w-[71.95px]" />
            <TextText1 text="400ml" additionalClassNames="left-[305.65px] top-[3.2px] w-[38.083px]" />
          </Container>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[276.133px] left-[calc(50%+2px)] top-[calc(50%+130.5px)] w-[380px]" data-name="Container">
        <div className="absolute content-stretch flex h-[49px] items-start left-0 pb-[1.067px] pt-[12px] top-0 w-[380px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Nước mắm" additionalClassNames="w-[80.667px]" />
            <TextText1 text="4 muống canh" additionalClassNames="left-[254.75px] top-[3.2px] w-[88.983px]" />
          </Container>
        </div>
        <div className="absolute h-[42px] left-0 top-[62.07px] w-[380px]" data-name="Container">
          <TextText text="Hành lá" additionalClassNames="w-[55.7px]" />
          <TextText1 text="1 lạng" additionalClassNames="left-[311.98px] top-[3.2px] w-[31.75px]" />
          <ImageImage additionalClassNames="left-[358px] top-[3.07px]" />
        </div>
        <div className="absolute content-stretch flex h-[49.067px] items-start left-0 pb-[1.067px] pt-[12px] top-[92.07px] w-[380px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Đường" additionalClassNames="w-[50.233px]" />
            <TextText1 text="3 muống canh" additionalClassNames="left-[254.75px] top-[3.2px] w-[88.983px]" />
          </Container>
        </div>
        <div className="absolute content-stretch flex h-[49.067px] items-start left-0 pb-[1.067px] pt-[12px] top-[137.07px] w-[380px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Tiêu đen" additionalClassNames="w-[62.817px]" />
            <TextText1 text="1 muống cà phê" additionalClassNames="left-[243.3px] top-[3.2px] w-[100.433px]" />
          </Container>
        </div>
        <div className="absolute content-stretch flex h-[47px] items-start left-0 pb-[1.067px] pt-[12px] top-[185.13px] w-[380px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container>
            <TextText text="Hành tím" additionalClassNames="w-[67.3px]" />
            <TextText1 text="2 lạng" additionalClassNames="left-[310px] top-[4.93px] w-[40px]" />
            <ImageImage additionalClassNames="left-[359px] top-[2.93px]" />
          </Container>
        </div>
        <div className="absolute h-[40px] left-0 top-[240.07px] w-[380px]" data-name="Container">
          <TextText text="Tỏi" additionalClassNames="w-[22.567px]" />
          <TextText1 text="1 lạng" additionalClassNames="left-[312.07px] top-[3.2px] w-[31.667px]" />
          <ImageImage additionalClassNames="left-[358px] top-[1.93px]" />
        </div>
        <div className="absolute content-stretch flex h-[49px] items-start left-0 pb-[1.067px] pt-[12px] top-[44.07px] w-[380px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px" data-name="Container" />
        </div>
      </div>
      <ImageImage additionalClassNames="left-[373px] top-[129px]" />
      <ImageImage additionalClassNames="left-[373px] top-[178px]" />
      <ImageImage additionalClassNames="left-[373px] top-[224px]" />
      <div className="absolute inset-[8.9%_36.95%_84.14%_5.17%] overflow-clip">
        <p className="absolute font-['Be_Vietnam:Medium',sans-serif] leading-[normal] left-0 not-italic text-[20px] text-black top-[14px] whitespace-nowrap">Nguyên liệu chính</p>
      </div>
      <div className="absolute inset-[41.29%_40.89%_51.75%_1.23%] overflow-clip">
        <p className="absolute font-['Be_Vietnam:Medium',sans-serif] leading-[normal] left-0 not-italic text-[20px] text-black top-[14px] whitespace-pre">{`    Nguyên liệu phụ`}</p>
      </div>
    </div>
  );
}