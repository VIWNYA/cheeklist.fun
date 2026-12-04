import type { RefObject } from "preact";
import { useEffect, useRef } from "preact/hooks";

type OutsideEvent = PointerEvent;

export const useClickOutside = (
    ref: RefObject<HTMLElement | null>,
    parentRef: RefObject<HTMLElement | null>,
    handler: (e: OutsideEvent) => void
) => {
    const handlerRef = useRef(handler);

    useEffect(() => {
        handlerRef.current = handler;
    }, [handler]);

    useEffect(() => {
        const listener = (e: OutsideEvent) => {
            const el = ref.current;
            const parent = parentRef.current;
            if (!el || !parent) return;

            if (
                el.contains(e.target as Node) ||
                parent.contains(e.target as Node)
            )
                return;

            handler(e);
        };

        document.addEventListener("pointerdown", listener);

        return () => {
            document.removeEventListener("pointerdown", listener);
        };
    }, [ref, parentRef]);
};
