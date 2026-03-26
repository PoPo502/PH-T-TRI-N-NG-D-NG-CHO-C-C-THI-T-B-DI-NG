import clsx from "clsx";
import svgPaths from "./svg-v9ubovfr3o";
type ContainerProps = {
  additionalClassNames?: string;
};

function Container({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerProps>) {
  return (
    <div className={clsx("h-[24px] relative", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type TextText1Props = {
  text: string;
  additionalClassNames?: string;
};

function TextText1({ text, additionalClassNames = "" }: TextText1Props) {
  return (
    <div className={clsx("absolute content-stretch flex h-[20px] items-start top-[3.2px]", additionalClassNames)}>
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

export default function NguyenLiu() {
  return (
    <div className="relative size-full" data-name="Nguyên liệu">
      <div className="absolute h-[489px] left-0 top-0 w-[405px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 405 489">
          <path d={svgPaths.p3e0eac40} fill="var(--fill-0, white)" id="Rectangle 66" />
        </svg>
      </div>
      <div className="absolute content-stretch flex flex-col h-[440.533px] items-start left-[24px] top-[25px] w-[343.733px]" data-name="Container">
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Thịt ba chỉ" additionalClassNames="w-[75.733px]" />
            <TextText1 text="800g" additionalClassNames="left-[312.85px] w-[30.883px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Trứng" additionalClassNames="w-[42.417px]" />
            <TextText1 text="6 quả" additionalClassNames="left-[309.07px] w-[34.667px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Nước dừa" additionalClassNames="w-[71.95px]" />
            <TextText1 text="400ml" additionalClassNames="left-[305.65px] w-[38.083px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Đường" additionalClassNames="w-[50.233px]" />
            <TextText1 text="3 muống canh" additionalClassNames="left-[254.75px] w-[88.983px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Nước mắm" additionalClassNames="w-[80.667px]" />
            <TextText1 text="4 muống canh" additionalClassNames="left-[254.75px] w-[88.983px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Tỏi" additionalClassNames="w-[22.567px]" />
            <TextText1 text="6 tép" additionalClassNames="left-[312.07px] w-[31.667px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Hành tím" additionalClassNames="w-[67.3px]" />
            <TextText1 text="2 lạng" additionalClassNames="left-[317.97px] w-[25.767px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[49.067px] items-start pb-[1.067px] pt-[12px] relative shrink-0 w-full" data-name="Container">
          <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.067px] border-solid inset-0 pointer-events-none" />
          <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
            <TextText text="Tiêu đen" additionalClassNames="w-[62.817px]" />
            <TextText1 text="1 muống cà phê" additionalClassNames="left-[243.3px] w-[100.433px]" />
          </Container>
        </div>
        <div className="content-stretch flex h-[48px] items-start pt-[12px] relative shrink-0" data-name="Container">
          <Container additionalClassNames="shrink-0 w-[343.733px]">
            <TextText text="Hành lá" additionalClassNames="w-[55.7px]" />
            <TextText1 text="1 lạng" additionalClassNames="left-[311.98px] w-[31.75px]" />
          </Container>
        </div>
      </div>
    </div>
  );
}