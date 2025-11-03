import { themeAtom } from "~/state/atoms";
import { CustomBoard } from "./CustomBoard";
import { useAtom } from "jotai";
import { Alert } from "./Alert";

export const AlertBoard = () => {
  const [theme, setTheme] = useAtom(themeAtom);

  return (
    <CustomBoard theme={theme} className="flex h-full w-full flex-col p-[14px]">
      <p
        className={`text-[16px] ${theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
      >
        {"Alertas"}
      </p>
      <div className="flex-1" />
      <Alert
        theme={theme}
        alert="Resguardando Plantas en Maduración"
        icon="warn"
      />
      <div className="flex-1" />
    </CustomBoard>
  );
};
