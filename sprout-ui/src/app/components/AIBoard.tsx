import { useAtom } from "jotai";
import { imageAtom } from "~/state/atoms";
import { CustomBoard } from "./CustomBoard";
import { SectorBoard } from "./SectorBoard";

export const AIBoard = () => {
  const [image, setImage] = useAtom(imageAtom);

  // Format the base64 string as a proper data URL
  const getImageSrc = (base64String: string) => {
    // Check if it's already a data URL
    if (base64String.startsWith("data:")) {
      return base64String;
    }
    // Assume it's a PNG image and format as data URL
    return `data:image/png;base64,${base64String}`;
  };

  return (
    <div className="flex flex-1 flex-row gap-[18px]">
      <img
          src={getImageSrc(image)}
          className="h-[430px] rounded-[7px] border-[2px] border-[#D9AE36] mx-auto"
        />
    </div>
  );
};
