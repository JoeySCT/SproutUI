interface CustomBoardProps {
  theme: boolean;
  className: string;
  children?: React.ReactNode;
  color?: string;
}

export const CustomBoard = (props: CustomBoardProps) => {
  return (
    <div
      className={`${props.className} rounded-[12px] backdrop-blur-[50px]`}
      style={{
        backgroundColor:
          props.color ||
          (props.theme ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.12)"),
        border: props.theme
          ? "1px solid rgba(239, 193, 15, 1)"
          : "1px solid rgba(42, 80, 147, 1)",
      }}
    >
      {props.children}
    </div>
  );
};
