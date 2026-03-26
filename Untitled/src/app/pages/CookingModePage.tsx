import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import imgStep1 from "figma:asset/0069f40b2158ee4bc7de727102b507ceca4f5d2a.png";
import imgStep2 from "figma:asset/4cb09c888391bfd45ac9c1d42d6d5ff5dc4617db.png";
import imgDetailDefault from "figma:asset/48eee9dcfe751d96ed0d34105deeeb721582a4f3.png";
import imgTimerIcon from "figma:asset/0daa0648ac691ddd2b8c0e10ccae0fc95383ba65.png";
import { getRecipeById } from "../data/recipes";

const backArrowSvg =
  "M18.7509 7.87601C18.7509 8.17438 18.6324 8.46053 18.4214 8.67151C18.2104 8.88249 17.9243 9.00101 17.6259 9.00101H3.84464L8.67464 13.8301C8.88598 14.0414 9.00471 14.3281 9.00471 14.627C9.00471 14.9258 8.88598 15.2125 8.67464 15.4238C8.46329 15.6352 8.17665 15.7539 7.87776 15.7539C7.57888 15.7539 7.29223 15.6352 7.08089 15.4238L0.330887 8.67383C0.226007 8.56931 0.142791 8.44512 0.0860095 8.30837C0.0292285 8.17163 0 8.02502 0 7.87695C0 7.72889 0.0292285 7.58228 0.0860095 7.44553C0.142791 7.30878 0.226007 7.18459 0.330887 7.08008L7.08089 0.330076C7.18553 0.225429 7.30977 0.142418 7.4465 0.0857838C7.58322 0.0291492 7.72977 0 7.87776 0C8.02575 0 8.1723 0.0291492 8.30903 0.0857838C8.44576 0.142418 8.56999 0.225429 8.67464 0.330076C8.77928 0.434723 8.86229 0.558958 8.91893 0.695686C8.97556 0.832414 9.00471 0.978958 9.00471 1.12695C9.00471 1.27494 8.97556 1.42149 8.91893 1.55822C8.86229 1.69495 8.77928 1.81918 8.67464 1.92383L3.84464 6.75101H17.6259C17.9243 6.75101 18.2104 6.86954 18.4214 7.08052C18.6324 7.2915 18.7509 7.57765 18.7509 7.87601Z";

const refreshIconSvg =
  "M27.6616 2.74704V10.247M27.6616 10.247H20.5266M27.6616 10.247L22.1439 4.79704C20.8658 3.45294 19.2847 2.47105 17.548 1.94301C15.8113 1.41497 13.9757 1.35798 12.2123 1.77737C10.449 2.19675 8.8155 3.07884 7.46421 4.34132C6.11293 5.6038 5.08791 7.20552 4.4848 8.99704M1.5 22.747V15.247M1.5 15.247H8.63499M1.5 15.247L7.01772 20.697C8.29577 22.0412 9.87692 23.023 11.6136 23.5511C13.3503 24.0791 15.186 24.1361 16.9493 23.7167C18.7126 23.2973 20.3461 22.4153 21.6974 21.1528C23.0487 19.8903 24.0737 18.2886 24.6768 16.497";

const playArrowSvg = "M0 17.5V0L16.0417 8.75L0 17.5Z";

const timerExpiredBellPath1 =
  "M164.999 45.1064C188.049 46.1064 234.999 56.1064 235.999 96.6064C236.999 137.106 162.499 120.106 118.499 120.106C74.499 120.106 -0.500977 139.606 0.499023 96.6064C1.499 53.6064 42.499 46.1064 81.499 45.1064C81.499 31.1064 80 0.606415 122.499 0.606415C164.999 0.606415 164.999 31.1064 164.999 45.1064Z";

const stepImagesMap: Record<number, string> = {
  1: imgStep1,
  2: imgStep2,
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function CookingModePage() {
  const navigate = useNavigate();
  const { id, step } = useParams<{ id: string; step: string }>();
  const recipe = getRecipeById(id || "");
  const currentStepNum = parseInt(step || "1", 10);

  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentStep = recipe?.steps.find((s) => s.id === currentStepNum);
  const totalSteps = recipe?.steps.length ?? 1;

  // Reset timer when step changes
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimerRunning(false);
    setTimerExpired(false);
    if (currentStep) {
      setTimerSeconds(currentStep.timerMinutes * 60);
    }
  }, [currentStepNum, currentStep?.timerMinutes]);

  // Timer countdown
  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            setTimerExpired(true);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timerRunning]);

  const handleStartPause = () => {
    if (timerExpired) return;
    setTimerRunning((r) => !r);
  };

  const handleReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimerRunning(false);
    setTimerExpired(false);
    if (currentStep) setTimerSeconds(currentStep.timerMinutes * 60);
  };

  const goToStep = (stepNum: number) => {
    if (stepNum >= 1 && stepNum <= totalSteps) {
      navigate(`/cook/${id}/step/${stepNum}`);
    }
  };

  if (!recipe || !currentStep) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-white">
        <p className="font-['Inter',sans-serif] text-gray-500">Không tìm thấy công thức</p>
        <button onClick={() => navigate("/")} className="mt-4 text-[#F58700] cursor-pointer">
          Quay lại
        </button>
      </div>
    );
  }

  const stepImage = stepImagesMap[currentStepNum] || imgDetailDefault;
  const progress = currentStep
    ? 1 - timerSeconds / (currentStep.timerMinutes * 60)
    : 0;

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="bg-white px-4 pt-10 pb-3 flex items-center justify-between flex-shrink-0">
        <button className="cursor-pointer p-1" onClick={() => navigate(`/recipe/${id}`)}>
          <svg width="19" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
            <path d={backArrowSvg} fill="#1A1A1A" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          {currentStepNum > 1 && (
            <button
              className="bg-[#BF6A02] rounded-[38px] px-5 py-1.5 cursor-pointer"
              onClick={() => goToStep(currentStepNum - 1)}
            >
              <span className="font-['Inter',sans-serif] text-white" style={{ fontWeight: 700 }}>
                Trước
              </span>
            </button>
          )}

          <span className="font-['Inter',sans-serif] text-[20px] text-black text-center" style={{ fontWeight: 700 }}>
            Bước {currentStepNum}/{totalSteps}
          </span>

          {currentStepNum < totalSteps && (
            <button
              className="bg-[#BF6A02] rounded-[38px] px-5 py-1.5 cursor-pointer"
              onClick={() => goToStep(currentStepNum + 1)}
            >
              <span className="font-['Inter',sans-serif] text-white" style={{ fontWeight: 700 }}>
                Sau
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Step image */}
        <div className="relative">
          <img
            src={stepImage}
            alt={`Bước ${currentStepNum}`}
            className="w-full h-[229px] object-cover"
          />
          {/* Progress bar */}
          <div className="px-4 py-2 flex items-center gap-3 bg-white">
            <button className="cursor-pointer flex-shrink-0">
              <svg width="14" height="14" fill="none" viewBox="0 0 11 14">
                <path d="M0 14V0L11 7L0 14Z" fill="#1D1B20" />
              </svg>
            </button>
            <div className="flex-1 relative h-[6px] bg-[#8E8E93] rounded-full">
              <div
                className="absolute left-0 top-0 h-full bg-black rounded-full transition-all duration-500"
                style={{ width: `${Math.max(2, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Timer section */}
        <div className="mx-4 my-4 bg-[#D9D9D9] rounded-[39px] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 flex justify-center">
              <span
                className="font-['Inter',sans-serif] text-[24px] text-black"
                style={{ fontWeight: 700 }}
              >
                {formatTime(timerSeconds)}
              </span>
            </div>
            <img src={imgTimerIcon} alt="timer" className="w-6 h-6 object-contain" />
          </div>

          <div className="flex items-center justify-center gap-6 mt-3">
            {/* Start/Pause button */}
            <button
              className={`rounded-[38px] px-6 py-2 flex items-center gap-2 cursor-pointer ${
                timerExpired ? "bg-[#BF0502]" : "bg-[#BF0502]"
              }`}
              onClick={handleStartPause}
            >
              <span className="font-['Inter',sans-serif] text-white text-[18px]" style={{ fontWeight: 700 }}>
                {timerExpired ? "Hết giờ" : timerRunning ? "Dừng" : "Bắt đầu"}
              </span>
              {!timerExpired && (
                <svg width="14" height="14" fill="none" viewBox="0 0 16.0417 17.5">
                  <path d={playArrowSvg} fill="#FEF7FF" />
                </svg>
              )}
            </button>

            {/* Reset button */}
            <button className="cursor-pointer" onClick={handleReset}>
              <svg width="28" height="24" fill="none" viewBox="0 0 29.1616 25.4941">
                <path
                  d={refreshIconSvg}
                  stroke="#1E1E1E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Step instructions */}
        <div className="mx-0 mb-4 bg-[#D9D9D9] rounded-[16px] overflow-hidden">
          <div className="px-4 py-3">
            <h3
              className="font-['JetBrains_Mono',monospace] text-[20px] text-black text-center mb-2"
              style={{ fontWeight: 700 }}
            >
              Hướng dẫn bước {currentStepNum}
            </h3>
          </div>
          <div className="px-4 pb-5">
            {currentStep.detail.split("\n\n").map((para, idx) => (
              <p
                key={idx}
                className="font-['Inter',sans-serif] text-[15px] text-black mb-3 last:mb-0"
                style={{ fontWeight: 700 }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Navigation buttons at bottom */}
        <div className="flex gap-3 px-4 mb-6">
          {currentStepNum > 1 && (
            <button
              className="flex-1 bg-[#D9D9D9] rounded-[16px] py-3 cursor-pointer"
              onClick={() => goToStep(currentStepNum - 1)}
            >
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-black text-[16px]" style={{ fontWeight: 600 }}>
                ← Bước trước
              </span>
            </button>
          )}
          {currentStepNum < totalSteps ? (
            <button
              className="flex-1 bg-[#BF6A02] rounded-[16px] py-3 cursor-pointer"
              onClick={() => goToStep(currentStepNum + 1)}
            >
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[16px]" style={{ fontWeight: 600 }}>
                Bước tiếp →
              </span>
            </button>
          ) : (
            <button
              className="flex-1 bg-[#BF6A02] rounded-[16px] py-3 cursor-pointer"
              onClick={() => navigate(`/recipe/${id}`)}
            >
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-white text-[16px]" style={{ fontWeight: 600 }}>
                Hoàn thành! 🎉
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Timer expired overlay */}
      {timerExpired && (
        <div className="absolute inset-0 bg-black/40 flex items-start justify-center pt-16 z-50">
          <div className="mx-4 w-full max-w-[360px]">
            <div className="bg-[#C5EBF0] rounded-[45px] px-6 py-6 relative">
              {/* Bell icon area */}
              <div className="flex justify-center mb-2">
                <div className="relative w-[180px] h-[90px]">
                  <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 237 120.5">
                    <path d={timerExpiredBellPath1} fill="#BF0502" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img src={imgTimerIcon} alt="alarm" className="w-8 h-8 object-contain" />
                  </div>
                </div>
              </div>

              <h2 className="font-['Inter',sans-serif] text-white text-[32px] text-center mb-4" style={{ fontWeight: 700 }}>
                Hết giờ
              </h2>

              <div className="flex items-center justify-center gap-4">
                <button
                  className="bg-[#BF0502] rounded-[38px] px-6 py-2.5 cursor-pointer flex items-center gap-2"
                  onClick={handleReset}
                >
                  <span className="font-['Inter',sans-serif] text-[#FFFAFA] text-[18px]" style={{ fontWeight: 700 }}>
                    Đặt lại
                  </span>
                  <svg width="24" height="22" fill="none" viewBox="0 0 29.1616 25.4941">
                    <path d={refreshIconSvg} stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <button
                  className="cursor-pointer"
                  onClick={() => {
                    setTimerExpired(false);
                    if (currentStepNum < totalSteps) goToStep(currentStepNum + 1);
                    else navigate(`/recipe/${id}`);
                  }}
                >
                  <svg width="24" height="16" fill="none" viewBox="0 0 18.7509 15.7539">
                    <path
                      d={backArrowSvg}
                      fill="#1A1A1A"
                      transform="scale(-1,1) translate(-18.7509,0)"
                    />
                  </svg>
                </button>
              </div>

              <button
                className="mt-4 w-full flex justify-center cursor-pointer"
                onClick={() => {
                  setTimerExpired(false);
                  navigate(`/recipe/${id}`);
                }}
              >
                <span className="font-['Inter',sans-serif] text-[#FFFAFA] text-[20px]" style={{ fontWeight: 700 }}>
                  Thoát
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
