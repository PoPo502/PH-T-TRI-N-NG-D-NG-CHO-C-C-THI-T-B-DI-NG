import clsx from "clsx";
import svgPaths from "./svg-9rbg6h06ue";
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("size-[20px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <Wrapper1 additionalClassNames={additionalClassNames}>
      <g id="Icon">{children}</g>
    </Wrapper1>
  );
}

function Icon1() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full">
      <div className="absolute inset-[20.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3342 13.3323">
            <path d={svgPaths.pcb0000} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 6.66667">
            <path d={svgPaths.p2314a170} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <Wrapper additionalClassNames="absolute left-[16px] top-[15.07px]">
      <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
      <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
    </Wrapper>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className={clsx("content-stretch flex items-center overflow-clip py-[12px] relative rounded-[inherit] size-full", additionalClassNames)}>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(10,10,10,0.5)] whitespace-nowrap">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="absolute h-[50.133px] left-0 rounded-[14px] top-0 w-[343.733px]">
      <Text1 text={text} additionalClassNames="pl-[48px] pr-[16px]" />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.067px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}
type LabelTextProps = {
  text: string;
};

function LabelText({ text }: LabelTextProps) {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#364153] text-[14px]">{text}</p>
    </div>
  );
}

export default function DangKi() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[20.267px] relative size-full" data-name="Đăng kí">
      <div className="h-[914px] relative shrink-0 w-[412px]">
        <div className="absolute bg-[#2ad2c1] content-stretch flex flex-col h-[1119px] items-start left-0 top-0 w-[412px]" data-name="Container">
          <div className="h-[268px] relative shrink-0 w-full" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
              <div className="absolute bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center left-[24px] rounded-[35791400px] size-[40px] top-[48px]" data-name="Button">
                <Wrapper additionalClassNames="relative shrink-0">
                  <path d={svgPaths.p33f6b680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d="M15.8333 10H4.16667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </Wrapper>
              </div>
              <div className="absolute h-[132px] left-[24px] top-[112px] w-[343.733px]" data-name="Container">
                <div className="absolute bg-white content-stretch flex items-center justify-center left-[139.87px] rounded-[35791400px] size-[64px] top-0" data-name="Container">
                  <div className="relative shrink-0 size-[32px]" data-name="Icon">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <g id="Icon">
                        <path d={svgPaths.p85ac300} id="Vector" stroke="var(--stroke-0, #2AD2C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                        <path d="M8 22.6667H24" id="Vector_2" stroke="var(--stroke-0, #2AD2C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
                      </g>
                    </svg>
                  </div>
                </div>
                <div className="absolute content-stretch flex h-[32px] items-start left-0 top-[76px] w-[343.733px]" data-name="Heading 1">
                  <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[32px] min-h-px min-w-px not-italic relative text-[24px] text-center text-white">Tham gia Cookapp</p>
                </div>
                <div className="absolute content-stretch flex h-[20px] items-start left-0 top-[112px] w-[343.733px]" data-name="Paragraph">
                  <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-h-px min-w-px not-italic relative text-[#ffedd4] text-[14px] text-center">Tạo tài khoản để bắt đầu nấu ăn</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-tl-[24px] rounded-tr-[24px] w-full" data-name="Container">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start pt-[32px] px-[24px] relative size-full">
                <div className="content-stretch flex h-[32px] items-start relative shrink-0 w-full" data-name="Heading 2">
                  <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[32px] min-h-px min-w-px not-italic relative text-[#101828] text-[24px]">Đăng ký</p>
                </div>
                <div className="content-stretch flex items-center justify-center relative shrink-0 w-[354px]">
                  <div className="content-stretch flex flex-col gap-[21px] items-start relative shrink-0" data-name="Form">
                    <div className="content-stretch flex flex-col gap-[8px] h-[78.133px] items-start relative shrink-0 w-[343.733px]" data-name="Container">
                      <LabelText text="Họ và tên" />
                      <div className="h-[50.133px] relative shrink-0 w-full" data-name="Container">
                        <Text text="Nguyễn Văn A" />
                        <Wrapper additionalClassNames="absolute left-[16px] top-[15.07px]">
                          <path d={svgPaths.p2026e800} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          <path d={svgPaths.p6f5b580} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </Wrapper>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] h-[78.133px] items-start relative shrink-0 w-[343.733px]" data-name="Container">
                      <LabelText text="Email" />
                      <div className="h-[50.133px] relative shrink-0 w-full" data-name="Container">
                        <Text text="email@cua.ban" />
                        <Wrapper additionalClassNames="absolute left-[16px] top-[15.07px]">
                          <path d={svgPaths.pd919a80} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          <path d={svgPaths.p189c1170} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </Wrapper>
                      </div>
                    </div>
                    <div className="h-[98.133px] relative shrink-0 w-[343.733px]" data-name="Container">
                      <div className="absolute content-stretch flex h-[20px] items-start left-0 top-0 w-[343.733px]" data-name="Label">
                        <p className="flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] min-h-px min-w-px not-italic relative text-[#364153] text-[14px]">Mật khẩu</p>
                      </div>
                      <div className="absolute content-stretch flex h-[16px] items-start left-0 top-[82.13px] w-[343.733px]" data-name="Paragraph">
                        <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px]">Ít nhất 8 ký tự</p>
                      </div>
                      <div className="absolute h-[50.133px] left-0 top-[28px] w-[343.733px]" data-name="Container">
                        <div className="absolute h-[50.133px] left-0 rounded-[14px] top-0 w-[343.733px]" data-name="Password Input">
                          <Text1 text="Tạo mật khẩu" additionalClassNames="px-[48px]" />
                          <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.067px] border-solid inset-0 pointer-events-none rounded-[14px]" />
                        </div>
                        <Icon />
                        <div className="absolute content-stretch flex flex-col items-start left-[307.73px] size-[20px] top-[15.07px]" data-name="Button">
                          <Icon1 />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[8px] h-[78.133px] items-start relative shrink-0 w-[343.733px]" data-name="Container">
                      <LabelText text="Xác nhận mật khẩu" />
                      <div className="h-[50.133px] relative shrink-0 w-full" data-name="Container">
                        <div className="absolute h-[50.133px] left-0 rounded-[14px] top-0 w-[343.733px]" data-name="Password Input">
                          <Text1 text="Nhập lại mật khẩu" additionalClassNames="px-[48px]" />
                          <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.067px] border-solid inset-0 pointer-events-none rounded-[14px]" />
                        </div>
                        <Icon />
                        <div className="absolute content-stretch flex flex-col items-start left-[307.73px] size-[20px] top-[15.07px]" data-name="Button">
                          <Icon1 />
                        </div>
                      </div>
                    </div>
                    <div className="h-[64px] relative shrink-0 w-[343.733px]" data-name="Container">
                      <div className="absolute h-[20px] left-0 top-[12px] w-[14.85px]" data-name="Checkbox" />
                      <div className="absolute h-[48px] left-[26.85px] top-[8px] w-[316.883px]" data-name="Label">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] top-[2.2px] whitespace-nowrap">{`Tôi đồng ý với `}</p>
                        <div className="absolute h-[24px] left-[101.15px] top-[2.47px] w-[171.4px]" data-name="Button">
                          <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[86.5px] not-italic text-[#ff383c] text-[16px] text-center top-[-1.93px] whitespace-nowrap">{`Điều khoản & Điều kiện`}</p>
                        </div>
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[276.15px] not-italic text-[#4a5565] text-[14px] top-[2.47px] whitespace-nowrap">{` và `}</p>
                        <div className="absolute h-[24px] left-0 top-[24px] w-[143.217px]" data-name="Button">
                          <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[72.5px] not-italic text-[#f44336] text-[16px] text-center top-[-1.93px] whitespace-nowrap">Chính sách bảo mật</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#bf0502] h-[56px] relative rounded-[14px] shrink-0 w-[343.733px]" data-name="Button">
                      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[171.47px] not-italic text-[16px] text-center text-white top-[14.07px] whitespace-nowrap">Tạo tài khoản</p>
                    </div>
                    <div className="h-[20px] relative shrink-0 w-[343.733px]" data-name="Container">
                      <div className="absolute content-stretch flex h-[20px] items-center left-0 top-0 w-[343.733px]" data-name="Container">
                        <div className="flex-[1_0_0] h-[1.067px] min-h-px min-w-px relative" data-name="Container">
                          <div aria-hidden="true" className="absolute border-[#d1d5dc] border-solid border-t-[1.067px] inset-0 pointer-events-none" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex h-[20px] items-start justify-center left-0 top-0 w-[343.733px]" data-name="Container">
                        <div className="bg-white h-[20px] relative shrink-0 w-[138.933px]" data-name="Text">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[16px] relative size-full">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] whitespace-nowrap">Hoặc đăng ký với</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[50.133px] relative shrink-0 w-[343.733px]" data-name="Container">
                      <div className="absolute border-[#e5e7eb] border-[1.067px] border-solid h-[50.133px] left-0 rounded-[14px] top-0 w-[165.867px]" data-name="Button">
                        <Wrapper additionalClassNames="absolute left-[41.57px] top-[14px]">
                          <path d={svgPaths.p30690780} fill="var(--fill-0, #364153)" id="Vector" />
                          <path d={svgPaths.p9890e00} fill="var(--fill-0, #364153)" id="Vector_2" />
                          <path d={svgPaths.p3be9bef0} fill="var(--fill-0, #364153)" id="Vector_3" />
                          <path d={svgPaths.p11066b00} fill="var(--fill-0, #364153)" id="Vector_4" />
                        </Wrapper>
                        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[95.57px] not-italic text-[#364153] text-[16px] text-center top-[10.07px] whitespace-nowrap">Google</p>
                      </div>
                      <div className="absolute border-[#e5e7eb] border-[1.067px] border-solid h-[50.133px] left-[177.87px] rounded-[14px] top-0 w-[165.867px]" data-name="Button">
                        <Wrapper1 additionalClassNames="absolute left-[33.35px] top-[14px]">
                          <g clipPath="url(#clip0_2_627)" id="Icon">
                            <path d={svgPaths.pe448f00} fill="var(--fill-0, #364153)" id="Vector" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2_627">
                              <rect fill="white" height="20" width="20" />
                            </clipPath>
                          </defs>
                        </Wrapper1>
                        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[96.35px] not-italic text-[#364153] text-[16px] text-center top-[10.07px] whitespace-nowrap">Facebook</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[40px] relative shrink-0 w-full" data-name="Container">
                  <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[132.02px] not-italic text-[#4a5565] text-[16px] text-center top-[-1.93px] whitespace-nowrap">{`Đã có tài khoản? `}</p>
                  <div className="absolute h-[24px] left-[204px] top-[-1.67px] w-[79.85px]" data-name="Button">
                    <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[40px] not-italic text-[#ff383c] text-[16px] text-center top-[-1.93px] whitespace-nowrap">Đăng nhập</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}