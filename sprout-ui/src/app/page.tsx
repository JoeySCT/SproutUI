"use client";

import { useAtom } from "jotai";
import { themeAtom } from "~/state/atoms";
import { DayCycleScreen } from "./components/DayCycleScreen";
import { NightCycleScreen } from "./components/NightCycleScreen";

export default function HomePage() {
  const [theme, setTheme] = useAtom(themeAtom);

  return (
    <main className="flex h-screen w-screen items-center justify-center">
      {theme ? <DayCycleScreen /> : <NightCycleScreen />}
    </main>
  );
}
