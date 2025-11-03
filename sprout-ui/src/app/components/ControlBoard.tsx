import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { themeAtom } from "~/state/atoms";
import { CustomBoard } from "./CustomBoard";
import { CustomButton } from "./CustomButton";

export const ControlBoard = () => {
  const [theme, setTheme] = useAtom(themeAtom);
  const router = useRouter();
  return (
    <CustomBoard theme={theme} className="w-full p-[14px]">
      <div className="flex flex-row gap-[8px]">
        <img
          src={`/icons/power_${theme ? "light" : "dark"}.svg`}
          height={17}
          width={17}
        />
        <p
          className={`text-[16px] ${theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
        >
          {theme ? "Controles" : "Controles Nocturnos"}
        </p>
      </div>
      <div className="h-[15px] w-[1px]" />
      <CustomButton
        text={`Cambiar a ${theme ? "Ciclo Nocturno" : "Ciclo Diurno"}`}
        theme={theme}
        filled={true}
        onClick={() => {
          setTheme(!theme);
        }}
      />
      {theme ? (
        <CustomButton
          theme={theme}
          color="#FEEA84"
          textColor="#884B00"
          text="Análisis IA"
          className="mt-[10px]"
          filled={false}
          onClick={() => {
            router.push("/ai");
          }}
        />
      ) : (
        <div />
      )}
    </CustomBoard>
  );
};
