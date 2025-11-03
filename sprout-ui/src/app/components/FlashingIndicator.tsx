interface FlashingIndicatorProps {
  color: string;
  isFlashing?: boolean;
}

const FLASH_DURATION_MS = 1000;

export const FlashingIndicator = ({
  color,
  isFlashing = true,
}: FlashingIndicatorProps) => {
  return (
    <div
      className="flex h-[8px] w-[8px] rounded-full"
      style={{
        backgroundColor: color,
        animation: isFlashing
          ? `flash ${FLASH_DURATION_MS}ms ease-in-out infinite`
          : "none",
      }}
    ></div>
  );
};
