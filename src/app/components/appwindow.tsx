"use client";


import Draggable from "react-draggable";
import { useRef } from "react";
import { Projects, Contact } from "../functions/appwindowfunctions";
import { Experience } from "./experience";
import { About } from "./about";
import { AppIcon } from "./appicon";
import { Resume } from "../functions/appwindowfunctions";


const APPS = {
    About: About,
    Experience: Experience,
    Projects: Projects,
    Contact: Contact,
    Resume: Resume,
};

export type AppName = keyof typeof APPS;

export function AppWindow({appName, onClose}: {appName: AppName; onClose: () => void;}) {
    const nodeRef = useRef<HTMLDivElement>(null);

    const SelectedApp = APPS[appName];

    return(
        <Draggable nodeRef={nodeRef} bounds="parent" handle=".window-titlebar">
            <div ref={nodeRef} className="app-window">
                <div className={`window-titlebar window-titlebar--${appName.toLowerCase()}`}>
                    <div className="window-title">
                        <AppIcon appName={appName} size={18} />
                        <span>{appName === "Experience" ? "career.git — Commit History" : appName}</span>
                    </div>
                    <button
                        type="button"
                        onMouseDown={(event) => event.stopPropagation()}
                        onClick={onClose}
                        className="close-app-window"
                        aria-label={`Close ${appName} window`}>
                        X
                    </button>
                </div>
                <div className="window-content">
                    <SelectedApp />
                </div>
            </div>
        </Draggable>
    )
}


