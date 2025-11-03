interface AlertProps {
  alert: string;
  icon: string;
  theme: boolean;
}

export const Alert = (props: AlertProps) => {
  return (
    <div
      className={`h-[100px] w-full ${props.theme ? "bg-[#FFE9B7]" : "bg-[#B5C4E1]"} flex flex-row items-center rounded-[8px] border-[2px] p-[14px] ${props.theme ? "border-[#FF8905]" : "border-[#50A2FF]"} shadow`}
    >
      <img
        src={`/icons/${props.icon}_${props.theme ? "light" : "dark"}.svg`}
        width={30}
        height={30}
      />
      <div className="flex-1" />
      <p
        className={`max-w-[140px] text-center text-[14px] font-bold ${props.theme ? "text-[#9F2D00]" : "text-[#193CB8]"}`}
      >
        {props.alert}
      </p>
      <div className="flex-1" />
    </div>
  );
};
