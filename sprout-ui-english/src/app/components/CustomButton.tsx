interface CustomButtonProps {
  text?: string;
  icon?: string;
  filled?: boolean;
  onClick: () => void;
  theme?: boolean;
  className?: string;
  color?: string;
  textColor?: string;
}

export const CustomButton = ({
  text,
  icon,
  filled = false,
  onClick,
  theme = true,
  className,
  color,
  textColor,
}: CustomButtonProps) => {
  const defineBackground = () => {
    if (filled) {
      return theme ? "#D18700" : "#165DFB";
    }

    return theme ? "#FADB53" : "#283967";
  };

  const defineBorder = () => {
    return theme ? "#D18700" : "#165DFB";
  };

  return (
    <div
      className={`flex h-[30px] cursor-pointer items-center justify-center rounded-[8px] px-[10px] transition-all duration-300 hover:scale-[1.01] ${className} `}
      style={{
        backgroundColor: color || defineBackground(),
        border: `1px solid ${defineBorder()}`,
      }}
      onClick={onClick}
    >
      {icon != null ? (
        <img className="pt-[1px] pl-[1px]" src={icon} height={13} width={14} />
      ) : (
        <div></div>
      )}
      {text != null ? (
        <p
          className="text-[14px]"
          style={{ color: textColor || "rgba(255, 255, 255, 0.8)" }}
        >
          {text}
        </p>
      ) : (
        <div></div>
      )}
    </div>
  );
};
