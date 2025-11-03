import { useAtom } from "jotai";
import { ControlBoard } from "./ControlBoard";
import { NavBar } from "./NavBar";
import { connectedAtom, lastActualizationAtom } from "~/state/atoms";
import { MainBody } from "./MainBody";
import { Footer } from "./Footer";

export const NightCycleScreen = () => {
  const [lastActualization, setLastActualization] = useAtom(
    lastActualizationAtom,
  );
  const [connected, setConnected] = useAtom(connectedAtom);

  return (
    <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#131D33] via-[#1E388E] to-[#551D8B]">
      <NavBar isLightMode={false} />
      <MainBody />
      <Footer
        isLightMode={false}
        connected={connected}
        mainText={"Última Actualización: "}
        time={lastActualization}
        connectedText={connected ? "Conectado" : "Reconectando"}
      />
    </div>
  );
};
