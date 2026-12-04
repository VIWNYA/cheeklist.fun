import type {
    ComponentChildren,
    FunctionComponent,
    TargetedMouseEvent
} from "preact";
import {
    useEffect,
    useRef,
    useState,
    type Dispatch,
    type StateUpdater
} from "preact/hooks";
import styles from "./ComplexChallenge.module.scss";

type Props = {
    id: string;
    text: string;
    completed: string[];
    setCompleted: Dispatch<StateUpdater<string[]>>;
    children: ComponentChildren;
};

const ComplexChallenge: FunctionComponent<Props> = ({
    text,
    id,
    completed,
    children
}) => {
    const [isOpen, setOpen] = useState(false);
    const [closedHeight, setClosedHeight] = useState<number>(54);
    const containerRef = useRef<HTMLDivElement>(null);
    const upperRef = useRef<HTMLDivElement>(null);
    const handleStopPropagation = (e: TargetedMouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    };
    useEffect(() => {
        if (!upperRef.current || !containerRef.current) return;
        const observer = new ResizeObserver(() => {
            if (!isOpen && upperRef.current && containerRef.current) {
                const height = upperRef.current.offsetHeight + 24;
                setClosedHeight(height);
                containerRef.current.style.height = height + "px";
            }
        });
        observer.observe(upperRef.current);
        return () => observer.disconnect();
    }, [isOpen]);
    const handleToggle = () => {
        const elem = containerRef.current;
        if (!elem) return;
        if (!isOpen) {
            elem.style.height = elem.scrollHeight + "px";
        } else {
            elem.style.height = closedHeight + "px";
        }
        setOpen((prev) => !prev);
    };
    return (
        <div
            className={styles.container}
            onClick={handleToggle}
            ref={containerRef}
        >
            <div className={styles.upperContainer} ref={upperRef}>
                <div
                    className={
                        isOpen ? styles.arrowButtonUp : styles.arrowButtonDown
                    }
                />
                {completed.includes(id) ? (
                    <s class={styles.strikedText}>{text}</s>
                ) : (
                    <p class={styles.text}>{text}</p>
                )}
            </div>
            <div
                className={styles.bottomContainer}
                onClick={handleStopPropagation}
                onFocusIn={() => {
                    const elem = containerRef.current;
                    if (!isOpen && elem) {
                        elem.style.height = elem.scrollHeight + "px";
                        setOpen(true);
                    }
                }}
            >
                {children}
            </div>
        </div>
    );
};
export { ComplexChallenge };
