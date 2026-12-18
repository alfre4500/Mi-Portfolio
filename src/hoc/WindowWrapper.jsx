import useWindowStore from "#store/window.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRef } from "react";

gsap.registerPlugin(Draggable);

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const ref = useRef(null);

        const win = windows?.[windowKey];
        const isOpen = win?.isOpen ?? false;
        const isMaximised = win?.isMaximised ?? false;
        const zIndex = win?.zIndex ?? 0;

        useGSAP(() => {
            if (!win || !ref.current) return;
            const el = ref.current;

            if (isOpen) {
                el.style.display = "block";
                if (window.innerWidth > 768) {
                    gsap.fromTo(
                        el,
                        { scale: 0.9, opacity: 0, y: 24 },
                        { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: "power3.out", clearProps: "scale" }
                    );
                } else {
                    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out" });
                }
            } else {
                el.style.display = "none";
            }
        }, [isOpen]);

        useGSAP(() => {
            if (!win || !ref.current || !isOpen) return;
            if (window.innerWidth <= 768) return;

            if (isMaximised) {
                gsap.set(ref.current, { x: 0, y: 0, clearProps: "transform" });
                return;
            }

            const dragInstance = Draggable.create(ref.current, {
                type: "x,y",
                trigger: ref.current.querySelector("#window-header") || ref.current,
                onPress: () => focusWindow(windowKey),
                zIndexBoost: false,
            });

            return () => {
                if (dragInstance[0]) dragInstance[0].kill();
            };
        }, [isOpen, isMaximised]);

        if (!win) return null;

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{ zIndex }}
                onMouseDown={() => focusWindow(windowKey)}
                className={`absolute ${!isOpen ? "hidden" : ""} ${isMaximised ? "window-maximized" : ""} app-window`}
            >
                <Component id={windowKey} {...props} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;

    return Wrapped;
};

export default WindowWrapper;
