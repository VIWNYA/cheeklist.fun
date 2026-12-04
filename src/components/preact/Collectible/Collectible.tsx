import type { FunctionComponent, TargetedMouseEvent } from "preact";
import type { Dispatch, StateUpdater } from "preact/hooks";
import type { Lang } from "@/lib/types";
import { useRef } from "preact/hooks";
import { t } from "@/i18n/translate";
import styles from "./Collectible.module.scss";

type Props = {
    id: string;
    lang: Lang;
    name: string;
    hint: string;
    imageUrl: string;
    completed: string[];
    setCompleted: Dispatch<StateUpdater<string[]>>;
};

const Collectible: FunctionComponent<Props> = ({
    id,
    lang,
    name,
    hint,
    imageUrl,
    completed,
    setCompleted
}) => {
    const toggleCompleted = () => {
        setCompleted((prev) =>
            prev.includes(id)
                ? prev.filter((itemId) => itemId !== id)
                : [...prev, id]
        );
    };

    const handleClick = (e: TargetedMouseEvent<HTMLDivElement>) => {
        if (
            (hintRef.current && hintRef.current.contains(e.target as Node)) ||
            (hintContainerRef.current &&
                hintContainerRef.current.contains(e.target as Node))
        )
            return;
        toggleCompleted();
    };
    const hintContainerRef = useRef<HTMLDivElement>(null);
    const hintRef = useRef<HTMLDivElement>(null);
    return (
        <div
            class={styles.container}
            role="checkbox"
            tabIndex={0}
            aria-label={name}
            aria-checked={completed.includes(id)}
            onClick={handleClick}
            onKeyDown={(event) => {
                if (
                    event.target === event.currentTarget &&
                    (event.key === " " || event.key === "Enter")
                ) {
                    event.preventDefault();
                    if (!event.repeat) toggleCompleted();
                }
            }}
        >
            <p className={styles.status}>
                {t(lang, "status")}:{" "}
                <span
                    className={
                        completed.includes(id)
                            ? styles.greenText
                            : styles.redText
                    }
                >
                    {completed.includes(id)
                        ? t(lang, "found")
                        : t(lang, "notFound")}
                </span>
            </p>
            <img
                className={styles.image}
                src={imageUrl}
                alt={`${name} music disc`}
            />
            <div className={styles.name}>
                {completed.includes(id) ? (
                    <s class={styles.strikedText}>{name}</s>
                ) : (
                    <p class={styles.text}>{name}</p>
                )}
            </div>
            <div className={styles.hint} ref={hintContainerRef}>
                <p className={styles.hintMarker}>?</p>
                <div className={styles.hintTextContainer} ref={hintRef}>
                    <p className={styles.hintText}>{hint}</p>
                </div>
            </div>
        </div>
    );
};
export { Collectible };
