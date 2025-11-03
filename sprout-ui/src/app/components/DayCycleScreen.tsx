import { useAtom } from "jotai";
import { Footer } from "./Footer";
import { connectedAtom, lastActualizationAtom } from "~/state/atoms";
import { MainBody } from "./MainBody";
import { AINavBar } from "./AINavBar";
import { NavBar } from "./NavBar";

export const DayCycleScreen = () => {
  const [lastActualization, setLastActualization] = useAtom(
    lastActualizationAtom,
  );
  const [connected, setConnected] = useAtom(connectedAtom);

  return (
    <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#FFDC04] to-[#F2B300]">
      <NavBar isLightMode={true} />
      <MainBody />
      <Footer
        isLightMode={true}
        connected={connected}
        mainText={"Última Actualización: "}
        time={lastActualization}
        connectedText={connected ? "Conectado" : "Reconectando"}
      />
    </div>
  );
};
