import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

import { WINDOW_CONFIG, INITIAL_Z_INDEX } from '../constants/index.js';

export const useWindowStore = create(immer((set) => ({
    windows: WINDOW_CONFIG,
    nextzindex: INITIAL_Z_INDEX + 1,

    openWindow: (windowkey, data = null) => set((state) => {
        const win = state.windows[windowkey];
        if (!win) return;

        win.isOpen = true;
        win.zIndex = state.nextzindex;
        win.isPending = false;
        win.data = data ?? win.data;
        state.nextzindex++;
    }),

    closeWindow: (windowkey) => set((state) => {
        const win = state.windows[windowkey];
        if (!win) return;

        win.isOpen = false;
        win.isMaximised = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
        win.isPending = false;
    }),

    minimizeWindow: (windowkey) => set((state) => {
        const win = state.windows[windowkey];
        if (!win) return;

        win.isOpen = false;
        win.isPending = false;
    }),

    toggleMaximizeWindow: (windowkey) => set((state) => {
        const win = state.windows[windowkey];
        if (!win) return;

        win.isMaximised = !win.isMaximised;
        win.zIndex = state.nextzindex++;
    }),

    closeTopWindow: () => set((state) => {
        const openEntries = Object.entries(state.windows).filter(([, w]) => w.isOpen);
        if (openEntries.length === 0) return;

        const [topKey] = openEntries.reduce((best, curr) =>
            curr[1].zIndex > best[1].zIndex ? curr : best
        );
        const win = state.windows[topKey];
        win.isOpen = false;
        win.isMaximised = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
        win.isPending = false;
    }),

    closeAllWindows: () => set((state) => {
        Object.values(state.windows).forEach((win) => {
            win.isOpen = false;
            win.isMaximised = false;
            win.zIndex = INITIAL_Z_INDEX;
            win.data = null;
            win.isPending = false;
        });
    }),

    closePendingWindows: () => set((state) => {
        const openWindows = Object.values(state.windows).filter((w) => w.isOpen);
        if (openWindows.length <= 1) return;

        const maxZ = Math.max(...openWindows.map((w) => w.zIndex));

        openWindows.forEach((win) => {
            if (win.zIndex < maxZ) {
                win.isOpen = false;
                win.isMaximised = false;
                win.zIndex = INITIAL_Z_INDEX;
                win.data = null;
                win.isPending = false;
            }
        });
    }),

    markWindowPending: (windowkey) => set((state) => {
        const win = state.windows[windowkey];
        if (!win || !win.isOpen) return;
        win.isPending = true;
    }),

    focusWindow: (windowkey) => set((state) => {
        const win = state.windows[windowkey];
        if (!win) return;

        win.zIndex = state.nextzindex++;
        win.isPending = false;
    }),
})));

export default useWindowStore;
