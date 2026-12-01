"use client";

import { useEffect, useRef, useState } from "react";
import { FileMenu } from "./file-menu";
import { HelpMenu } from "./help-menu";

export function Header() {
    const [fileMenuOpen, setFileMenuOpen] = useState(false);
    const fileMenuRef = useRef<HTMLLIElement>(null);
    const [helpMenuOpen, setHelpMenuOpen] = useState(false);
    const helpMenuRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        if (!fileMenuOpen) return;

        function handlePointerDown(event: PointerEvent) {
            if (!fileMenuRef.current?.contains(event.target as Node)) {
                setFileMenuOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") setFileMenuOpen(false);
        }

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [fileMenuOpen]);

    useEffect(() => {
        if (!helpMenuOpen) return;

        function handlePointerDown(event: PointerEvent) {
            if (!helpMenuRef.current?.contains(event.target as Node)) {
                setHelpMenuOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") setHelpMenuOpen(false);
        }

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [helpMenuOpen]);

    return (
        <header className="desktop-menubar" aria-label="Desktop menu bar">
            <nav aria-label="Main menu">
                <ul className="desktop-menubar__items">
                    <li className="desktop-menubar__file-control" ref={fileMenuRef}>
                        <button
                            type="button"
                            aria-expanded={fileMenuOpen}
                            aria-controls="file-menu"
                            onClick={() => setFileMenuOpen((open) => !open)}
                        >
                            File
                        </button>
                        {fileMenuOpen && <FileMenu />}
                    </li>
                    <li className="desktop-menubar__help-control" ref={helpMenuRef}>
                        <button
                            type="button"
                            aria-expanded={helpMenuOpen}
                            aria-controls="help-menu"
                            onClick={() => setHelpMenuOpen((open) => !open)}
                        >
                            Help
                        </button>
                        {helpMenuOpen && <HelpMenu />}
                    </li>
                </ul>
            </nav>
            <div className="desktop-menubar__status" aria-label="Wi-Fi">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                    <path d="M2.5 7.2a11.2 11.2 0 0 1 15 0M5.3 10a7 7 0 0 1 9.4 0M8.1 12.8a2.9 2.9 0 0 1 3.8 0M10 16h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
            </div>
        </header>
    );
}
