import { createContext, useContext, useState, type ReactNode } from 'react';

type Win = { id: string; content: ReactNode; z: number };

type ManagerValue = {
    windows: Win[];
    open: (id: string, content: ReactNode) => void;
    focus: (id: string) => void;
    close: (id: string) => void;
};

const Manager = createContext<ManagerValue | null>(null);
const WindowId = createContext<string | null>(null);
let z = 10;

export function WindowManager({ children }: { children: ReactNode }) {
    const [windows, setWindows] = useState<Win[]>([]);

    const focus = (id: string) =>
        setWindows((list) => list.map((w) => (w.id === id ? { ...w, z: ++z } : w )));

    const open = (id: string, content: ReactNode) =>
        setWindows((list) =>
            list.some((w) => w.id === id)
                ? list.map((w) => (w.id === id ? { ...w, content, z: ++z } : w))
                : [ ...list, { id, content, z: ++z }]);

    const close = (id: string) =>
        setWindows((list) => list.filter((w) => w.id !== id));

    return (
        <Manager.Provider value={{ windows, open, focus, close }}>
            {children}
            {windows.map((w) => (
                <WindowId.Provider key={w.id} value={w.id}>
                    {w.content}
                </WindowId.Provider>
            ))}
        </Manager.Provider>
    )
}

export function useWindows() {
    const manager = useContext(Manager);
    if (!manager) throw new Error('useWindows must be used inside <WindowManager>');
    return manager;
}

export function useWindow() {
    const id = useContext(WindowId);
    if (id === null) throw new Error('useWindow must be used inside a window opened with open()');
    const { windows, focus, close } = useWindows();
    const mine = windows.find((w) => w.id === id);
    return {
        zIndex: mine?.z,
        active: mine?.z === Math.max(...windows.map((w) => w.z)),
        focus: () => focus(id),
        close: () => close(id),
    }
}
