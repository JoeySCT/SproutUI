import { CustomButton } from "./CustomButton";

interface NavBarProps {
  isLightMode?: boolean;
}

export const NavBar = ({ isLightMode = true }: NavBarProps) => {
  return (
    <div
      className={`flex h-[60px] w-full flex-row border-b border-black/[0.1] bg-black/[0.03] px-[15px] backdrop-blur-[100px]`}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center">
          <img
            src={`icons/${isLightMode ? "sun_light" : "moon"}.svg`}
            height={27}
            width={27}
          />
          <div className="h-[1px] w-[12px]" />
          <p
            className={`text-[21px] ${isLightMode ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
          >
            {isLightMode ? "Circulo Diurno" : "Circulo Nocturno"}
          </p>
        </div>
        <CustomButton
          filled={false}
          icon={`icons/gear_${isLightMode ? "light" : "dark"}.svg`}
          theme={isLightMode}
          onClick={() => {}}
        />
      </div>
    </div>
  );
};
