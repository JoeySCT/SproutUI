interface LightBoxProps {
  theme: boolean;
  title: string;
  uv: number;
  lux: number;
}

export const LightBox = (props: LightBoxProps) => {
  const formatNum = (val: number) => {
    // Special case: display full value for 2000 lux
    if (val === 2000) {
      return val.toString();
    }
    return val > 10000 ? `${(val / 1000).toFixed(0)}k` : val.toString();
  };

  const colors = {
    healthy: {
      day: "#00C950",
      night: "#2C7FFF",
    },
    moderate: {
      day: "#F0B000",
      night: "#615FFF",
    },
    dangerous: {
      day: "#FF6900",
      night: "#AD47FF",
    },
  };

  const dangerRangeLux = (lux: number) => {
    // Healthy: 1500 to 10000 lux
    if (lux >= 1500 && lux <= 10000) {
      return colors["healthy"][props.theme ? "day" : "night"];
    }
    // Moderate: 10000 to 100000 lux
    if (lux > 10000 && lux <= 100000) {
      return colors["moderate"][props.theme ? "day" : "night"];
    }
    // Dangerous: > 100000 lux
    if (lux > 100000) {
      return colors["dangerous"][props.theme ? "day" : "night"];
    }
    // Low light: < 1500 lux (treat as moderate for visibility)
    return colors["moderate"][props.theme ? "day" : "night"];
  };

  const dangerRangeUV = (uv: number) => {
    // Healthy: 0 to 3 UVI
    if (uv >= 0 && uv <= 3) {
      return colors["healthy"][props.theme ? "day" : "night"];
    }
    // Moderate: 3 to 5 UVI
    if (uv > 3 && uv <= 5) {
      return colors["moderate"][props.theme ? "day" : "night"];
    }
    // Dangerous: > 5 UVI
    if (uv > 5) {
      return colors["dangerous"][props.theme ? "day" : "night"];
    }
    // Fallback for negative values (treat as healthy)
    return colors["healthy"][props.theme ? "day" : "night"];
  };

  return (
    <div
      className={`h-full w-full rounded-[10px] border-[4px] ${props.theme ? "border-[#C2942F] bg-white/[0.2]" : "border-[#4868B9] bg-black/[0.12]"} flex flex-col p-[12px]`}
    >
      <p
        className={`text-center text-[14px] font-medium ${props.theme ? "text-[#733D0A]" : "text-[#BFDBFF]"}`}
      >
        {props.title}
      </p>
      <div className="w-full flex-1" />
      {/* BOARD 1 */}
      <div className="flex flex-row items-center gap-[12px]">
        <img
          src={`/icons/sun_${props.theme ? "light" : "dark"}.svg`}
          height={30}
          width={30}
        />
        <p
          className={`text-center text-[16px] font-bold ${props.theme ? "text-[#884B00]" : "text-[#BFDBFF]"}`}
        >
          Luz
        </p>
      </div>
      <div className="mt-[2px] flex flex-row items-center gap-[10px]">
        <div
          className="h-[18px] w-[18px] rounded-full"
          style={{ backgroundColor: dangerRangeLux(props.lux) }}
        />
        <p
          className={`text-[20px] font-extrabold ${props.theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
        >{`${formatNum(props.lux)} lux`}</p>
      </div>
      {/* BOARD 2 */}
      <div className="h-[25px] w-full" />
      <div className="flex flex-row items-center gap-[12px]">
        <img
          src={`/icons/bolt_${props.theme ? "light" : "dark"}.svg`}
          height={25}
          width={25}
        />
        <p
          className={`text-center text-[13px] font-bold ${props.theme ? "text-[#884B00]" : "text-[#BFDBFF]"}`}
        >
          UV
        </p>
      </div>
      <div className="mt-[2px] flex flex-row items-center gap-[10px]">
        <div
          className="h-[18px] w-[18px] rounded-full"
          style={{ backgroundColor: dangerRangeUV(props.uv) }}
        />
        <p
          className={`text-[16px] font-extrabold ${props.theme ? "text-[#733D0A]" : "text-[#DBEAFE]"}`}
        >{`${formatNum(props.uv)} UVI`}</p>
      </div>
      <div className="w-full flex-1" />
    </div>
  );
};
