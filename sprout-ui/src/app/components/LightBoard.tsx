import { useAtom } from "jotai";
import { CustomBoard } from "./CustomBoard";
import { themeAtom } from "~/state/atoms";
import { luxInDomeAtom } from "~/state/atoms";
import { luxOutDomeAtom } from "~/state/atoms";
import { uvInDomeAtom } from "~/state/atoms";
import { uvOutDomeAtom } from "~/state/atoms";
import { LightBox } from "./LightBox";

export const LightBoard = () => {
  const [theme, setTheme] = useAtom(themeAtom);
  const [luxInDome, setLuxInDome] = useAtom(luxInDomeAtom);
  const [luxOutDome, setLuxOutDome] = useAtom(luxOutDomeAtom);
  const [uvInDome, setUvInDome] = useAtom(uvInDomeAtom);
  const [uvOutDome, setUvOutDome] = useAtom(uvOutDomeAtom);
  
  

  return (
    <CustomBoard
      theme={theme}
      className="flex h-full w-[58%] flex-col p-[14px]"
    >
      <p
        className={`text-[16px] ${theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
      >
        {"Niveles de Iluminación"}
      </p>
      <div className="h-[15px] w-[1px]" />
      <div className="flex h-full w-full flex-row gap-[14px]">
        <LightBox theme={theme} title="Dentro del Domo" uv={uvInDome} lux={luxInDome} />
        <LightBox theme={theme} title="Fuera del Domo" uv={uvOutDome} lux={luxOutDome} />
      </div>
    </CustomBoard>
  );
};
