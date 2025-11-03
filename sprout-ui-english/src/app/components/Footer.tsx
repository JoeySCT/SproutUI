import { FlashingIndicator } from "./FlashingIndicator";

interface FooterProps {
  isLightMode: boolean;
  connected: boolean;
  mainText: string;
  time: string;
  connectedText: string;
}

export const Footer = (props: FooterProps) => {
  const formatTime = () => {
    if (!props.time) return "";

    const date = new Date(props.time);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      className={`flex h-[45px] w-full flex-row items-center border-t border-black/[0.1] bg-black/[0.03] px-[15px] backdrop-blur-[100px]`}
    >
      <p
        className={`text-[16px] ${props.isLightMode ? "text-[#884B00]" : "text-[#BFDBFF]"}`}
      >{`${props.mainText}${formatTime()}`}</p>
      <div className="h-[1px] flex-1" />
      <FlashingIndicator
        color={props.connected ? "#00C950" : "#FF6900"}
        isFlashing={!props.connected}
      />
      <div className="h-[1px] w-[8px]" />
      <p
        className={`text-[16px] ${props.isLightMode ? "text-[#884B00]" : "text-[#BFDBFF]"}`}
      >
        {props.connectedText}
      </p>
    </div>
  );
};
