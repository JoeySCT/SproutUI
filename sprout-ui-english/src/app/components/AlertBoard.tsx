import { themeAtom, luxOutDomeAtom } from "~/state/atoms";
import { CustomBoard } from "./CustomBoard";
import { useAtom } from "jotai";
import { Alert } from "./Alert";

export const AlertBoard = () => {
  const [theme, setTheme] = useAtom(themeAtom);
  const [luxOutDome] = useAtom(luxOutDomeAtom);

  return (
    <CustomBoard theme={theme} className="flex h-full w-full flex-col p-[14px]">
      <p
        className={`text-[16px] ${theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
      >
        {"Alerts"}
      </p>
      <div className="flex-1" />
      {/* High Light Level Alert - Only show during day mode when outside lux > 5000 */}
      {theme && luxOutDome > 5000 && (
        <Alert
          theme={theme}
          alert="Warning, light levels are too high."
          icon="warn"
        />
      )}
      {/* Low Light Level Alert - Only show during day mode when outside lux < 1000 */}
      {theme && luxOutDome < 1000 && (
        <Alert
          theme={theme}
          alert="Warning, light levels are too low."
          icon="warn"
        />
      )}
      {/* Night Mode High Light Alert - Only show during night mode when outside lux > 5000 */}
      {!theme && luxOutDome > 5000 && (
        <Alert
          theme={theme}
          alert="Warning, light levels are too high."
          icon="warn"
        />
      )}
      <div className="flex-1" />
    </CustomBoard>
  );
};
