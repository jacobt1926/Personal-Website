"use client";

import { Footer } from "./components/footer";
import { DesktopIcon } from "./components/desktopicons";
import type { DesktopApp } from "./components/desktopicons";
import { AppWindow } from "./components/appwindow";
import { useState } from "react";
import type { AppName } from "./components/appwindow";
import { Header } from "./components/header";
import { useDragSelect } from "./hooks/useDragSelect";


export default function Home() {
  const [openApps, setOpenApps] = useState<AppName[]>([]);

  const { containerRef, handleMouseDown, selectedIds, SelectionBox } = useDragSelect();

  function openApp(appName: AppName) {
    setOpenApps((current) =>
      current.includes(appName) ? current : [...current, appName],
    );
  }

  const appNames: DesktopApp[] = [
    { appName: "Projects" },
    { appName: "Experience" },
    { appName: "About" },
    { appName: "Contact"},
    { appName: "Resume"},
  ];

  

  return(
    <main className="desktop-shell">
      <Header />
      <div className="desktop relative select-none w-full h-screen" ref={containerRef} onMouseDown={handleMouseDown}>
        <SelectionBox />
        <ul className="desktop-icon-list">
          {appNames.map((icon) => (
              <DesktopIcon
                key={icon.appName}
                appName={icon.appName}
                onOpen={() => openApp(icon.appName)}
              />
          ))}
        </ul>
        {openApps.map((appName) => (
          <AppWindow
            key={appName}
            appName={appName}
            onClose={() =>
              setOpenApps((current) => current.filter((app) => app !== appName))
            }
          />
        ))}
      
      </div>
      <Footer onOpen={openApp} />
    </main>
  );
}
