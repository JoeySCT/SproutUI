import { useRouter } from "next/navigation";
import { CustomButton } from "./CustomButton";

interface AINavBarProps {
  updated?: string;
}

export const AINavBar = ({ updated }: AINavBarProps) => {
  const router = useRouter();
  
  const formatTime = () => {
    if (!updated) return "";

    const date = new Date(updated);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      className={`flex h-[60px] w-full flex-row border-b border-black/[0.1] bg-black/[0.03] px-[15px] backdrop-blur-[100px]`}
    >
      <div className="flex w-full items-center justify-between mt-[3px]">
        <div className="flex items-center">
          <CustomButton
            filled={false}
            icon={`icons/back.svg`}
            theme={true}
            onClick={() => {
              router.back();
            }}
          />
          <div className="h-[1px] w-[12px]" />
          <img src={`icons/sun_light.svg`} height={27} />
          <div className="h-[1px] w-[12px]" />
          <p className={`text-[21px] text-[#733D0A]`}>Análisis IA de Plantas</p>
        </div>
        {updated && (
          <div className="flex items-center">
            <p className={`text-[16px] text-[#733D0A]`}>
              Última Actualización: {formatTime()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
