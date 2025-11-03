import { useAtom } from "jotai";
import { CustomBoard } from "./CustomBoard";
import { themeAtom } from "~/state/atoms";
import { ControlBoard } from "./ControlBoard";
import { AlertBoard } from "./AlertBoard";
import { LightBoard } from "./LightBoard";

export const MainBody = () => {
  const [theme, setTheme] = useAtom(themeAtom);

  return (
    <div className="flex flex-1 flex-row gap-[20px] p-[20px]">
      <div className="flex h-full w-[42%] flex-col">
        <ControlBoard />
        <div className="h-[20px] w-full" />
        <AlertBoard />
      </div>
      <LightBoard />
    </div>
  );
};
