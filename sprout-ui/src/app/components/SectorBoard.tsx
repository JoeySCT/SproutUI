import { useAtom } from "jotai";
import { CustomBoard } from "./CustomBoard";
import { sectorAtom } from "~/state/atoms";

interface SectorBoardProps {
  id: number;
}

export const SectorBoard = ({ id }: SectorBoardProps) => {
  const [sector, setSector] = useAtom(sectorAtom);

  // TODO: FIX THIS
  const classToInfo: Record<number, { color: string; text: string }> = {
    0: {
      color: "bg-[#00C950]",
      text: "Plantas\nSaludables",
    },
    1: {
      color: "bg-[#F0B000]",
      text: "Plantas\nSecas",
    },
    2: {
      color: "bg-[#FA2C37]",
      text: "Plantas\nFloreciendo",
    },
  };
  return (
    <CustomBoard theme={true} className={"flex- flex flex-1"}>
      <div className="flex w-[100px] flex-col justify-center">
        <p className="mt-[4px] text-center text-[10px] font-medium text-[#884B00]">
          SECCIÓN
        </p>
        <p className="text-center text-[24px] font-extrabold text-[#733D0A]">
          {id + 1}
        </p>
      </div>
      <div className="flex flex-1 flex-row items-center gap-[10px]">
        <div
          className={`h-[12px] w-[12px] rounded-full ${classToInfo[sector[id] || 0]?.color || ""}`}
        />
        <p className="text-[14px] text-[#884B00]">
          {classToInfo[sector[id] || 0]?.text || "Unknown"}
        </p>
      </div>
    </CustomBoard>
  );
};
