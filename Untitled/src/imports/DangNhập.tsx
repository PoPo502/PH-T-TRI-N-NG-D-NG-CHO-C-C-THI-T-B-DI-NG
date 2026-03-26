import clsx from "clsx";
import svgPaths from "./svg-eblpzbtpjf";
type IconProps = {
  additionalClassNames?: string;
};

function Icon({ children, additionalClassNames = "" }: React.PropsWithChildren<IconProps>) {
  return (
    <div className={clsx("absolute size-[20px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("content-stretch flex items-center overflow-clip py-[12px] relative rounded-[inherit] size-full", additionalClassNames)}>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(10,10,10,0.5)] whitespace-nowrap">{text}</p>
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

export default function DangNhp() {
  return (
    <div className="bg-[#2ad2c1] content-stretch flex flex-col items-start relative size-full" data-name="Đăng nhập">
      <div className="h-[260px] relative shrink-0 w-[412px]" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
          <div className="absolute bg-white content-stretch flex items-center justify-center left-[166px] rounded-[35791400px] size-[80px] top-[64px]" data-name="Container">
            <div className="relative shrink-0 size-[40px]" data-name="Icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <g id="Icon">
                  <path d={svgPaths.p396cd800} id="Vector" stroke="var(--stroke-0, #2AD2C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                  <path d="M10 28.3333H30" id="Vector_2" stroke="var(--stroke-0, #2AD2C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
                </g>
              </svg>
            </div>
          </div>
          <div className="absolute h-[36px] left-[24px] top-[160px] w-[364px]" data-name="Heading 1">
            <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[36px] left-[182.08px] not-italic text-[30px] text-center text-white top-[-2.13px] whitespace-nowrap">Chào mừng trở lại!</p>
          </div>
          <div className="absolute h-[24px] left-[24px] top-[204px] w-[364px]" data-name="Paragraph">
            <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[182.52px] not-italic text-[#ffedd4] text-[16px] text-center top-[-1.93px] whitespace-nowrap">Đăng nhập để tiếp tục nấu ăn</p>
          </div>
        </div>
      </div>
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-tl-[24px] rounded-tr-[24px] w-[412px]" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
          <div className="absolute content-stretch flex h-[32px] items-start left-[24px] top-[32px] w-[364px]" data-name="Heading 2">
            <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[32px] min-h-px min-w-px not-italic relative text-[#101828] text-[24px]">Đăng nhập</p>
          </div>
          <div className="absolute h-[418.4px] left-[24px] top-[88px] w-[364px]" data-name="Form">
            <div className="absolute content-stretch flex flex-col gap-[8px] h-[78.133px] items-start left-0 top-0 w-[364px]" data-name="Container">
              <LabelText text="Email" />
              <div className="h-[50.133px] relative shrink-0 w-full" data-name="Container">
                <div className="absolute h-[50.133px] left-0 rounded-[14px] top-0 w-[364px]" data-name="Email Input">
                  <Text text="email@cua.ban" additionalClassNames="pl-[48px] pr-[16px]" />
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.067px] border-solid inset-0 pointer-events-none rounded-[14px]" />
                </div>
                <Icon additionalClassNames="left-[16px] top-[15.07px]">
                  <path d={svgPaths.pd919a80} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p189c1170} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </Icon>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[8px] h-[78.133px] items-start left-0 top-[94.13px] w-[364px]" data-name="Container">
              <LabelText text="Mật khẩu" />
              <div className="h-[50.133px] relative shrink-0 w-full" data-name="Container">
                <div className="absolute h-[50.133px] left-0 rounded-[14px] top-0 w-[364px]" data-name="Password Input">
                  <Text text="Nhập mật khẩu" additionalClassNames="px-[48px]" />
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.067px] border-solid inset-0 pointer-events-none rounded-[14px]" />
                </div>
                <Icon additionalClassNames="left-[16px] top-[15.07px]">
                  <path d={svgPaths.p2566d000} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p1bf79e00} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </Icon>
                <div className="absolute content-stretch flex flex-col items-start left-[328px] size-[20px] top-[15.07px]" data-name="Button">
                  <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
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
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex h-[20px] items-start left-[260.02px] top-[191.47px] w-[103.983px]" data-name="Button">
              <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#f54900] text-[14px] text-center whitespace-nowrap">Quên mật khẩu?</p>
            </div>
            <div className="absolute bg-[#bf0502] h-[56px] left-0 rounded-[14px] top-[228.27px] w-[364px]" data-name="Button">
              <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[182.07px] not-italic text-[16px] text-center text-white top-[14.07px] whitespace-nowrap">Đăng nhập</p>
            </div>
            <div className="absolute h-[50.133px] left-0 top-[368.27px] w-[364px]" data-name="Container">
              <div className="absolute border-[#e5e7eb] border-[1.067px] border-solid h-[50.133px] left-0 rounded-[14px] top-0 w-[176px]" data-name="Button">
                <Icon additionalClassNames="left-[46.63px] top-[14px]">
                  <path d={svgPaths.p30690780} fill="var(--fill-0, #364153)" id="Vector" />
                  <path d={svgPaths.p9890e00} fill="var(--fill-0, #364153)" id="Vector_2" />
                  <path d={svgPaths.p3be9bef0} fill="var(--fill-0, #364153)" id="Vector_3" />
                  <path d={svgPaths.p11066b00} fill="var(--fill-0, #364153)" id="Vector_4" />
                </Icon>
                <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[100.63px] not-italic text-[#364153] text-[16px] text-center top-[10.07px] whitespace-nowrap">Google</p>
              </div>
              <div className="absolute border-[#e5e7eb] border-[1.067px] border-solid h-[50.133px] left-[188px] rounded-[14px] top-0 w-[176px]" data-name="Button">
                <div className="absolute left-[38.42px] size-[20px] top-[14px]" data-name="Icon">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_2_627)" id="Icon">
                      <path d={svgPaths.pe448f00} fill="var(--fill-0, #364153)" id="Vector" />
                    </g>
                    <defs>
                      <clipPath id="clip0_2_627">
                        <rect fill="white" height="20" width="20" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[101.42px] not-italic text-[#364153] text-[16px] text-center top-[10.07px] whitespace-nowrap">Facebook</p>
              </div>
            </div>
            <div className="absolute h-[20px] left-0 top-[324.27px] w-[364px]" data-name="Container">
              <div className="absolute content-stretch flex h-[20px] items-center left-0 top-0 w-[364px]" data-name="Container">
                <div className="flex-[1_0_0] h-[1.067px] min-h-px min-w-px relative" data-name="Container">
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-solid border-t-[1.067px] inset-0 pointer-events-none" />
                </div>
              </div>
              <div className="absolute content-stretch flex h-[20px] items-start justify-center left-0 pr-[0.017px] top-0 w-[364px]" data-name="Container">
                <div className="bg-white h-[20px] relative shrink-0 w-[136.483px]" data-name="Text">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[16px] relative size-full">
                    <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] whitespace-nowrap">Hoặc tiếp tục với</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[24px] left-[24px] top-[538.4px] w-[364px]" data-name="Container">
            <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[135.5px] not-italic text-[#4a5565] text-[16px] text-center top-[-0.4px] whitespace-nowrap">{`Chưa có tài khoản? `}</p>
            <div className="absolute h-[24px] left-[221.62px] top-0 w-[59.75px]" data-name="Button">
              <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[30.5px] not-italic text-[#f54900] text-[16px] text-center top-[-1.93px] whitespace-nowrap">Đăng ký</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}