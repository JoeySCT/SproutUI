"use client";

import { useAtom } from "jotai";
import { connectedAtom, lastActualizationAtom, themeAtom } from "~/state/atoms";
import { AINavBar } from "../components/AINavBar";
import { Footer } from "../components/Footer";
import { AIBoard } from "../components/AIBoard";

export default function AIPage() {
  const [theme, setTheme] = useAtom(themeAtom);
  const [lastActualization, setLastActualization] = useAtom(
    lastActualizationAtom,
  );
  const [connected, setConnected] = useAtom(connectedAtom);

  return (
    <div className="flex h-screen w-screen flex-col bg-gradient-to-br from-[#FFDC04] to-[#F2B300]">
      <AINavBar updated={lastActualization} />
      <AIBoard />
      
    </div>
  );
}
