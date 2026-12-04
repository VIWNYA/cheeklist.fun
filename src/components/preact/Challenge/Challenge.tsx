import type { FunctionComponent } from "preact";
import type { Dispatch, StateUpdater } from "preact/hooks";
import styles from "./Challenge.module.scss";

type Props = {
    id: string;
    text: string;
    completed: string[];
    setCompleted: Dispatch<StateUpdater<string[]>>;
    subChallenge?: boolean;
};

const Challenge: FunctionComponent<Props> = ({
    text,
    id,
    completed,
    setCompleted,
    subChallenge = false
}) => {
    const handleClick = () => {
        setCompleted((prev) =>
            prev.includes(id)
                ? prev.filter((taskId) => taskId !== id)
                : [...prev, id]
        );
    };
    return (
        <div
            class={styles.container}
            onClick={handleClick}
            style={{ width: subChallenge ? "525px" : "915px" }}
        >
            <input
                class={styles.checkbox}
                checked={completed.includes(id)}
                aria-checked={completed.includes(id)}
                type="checkbox"
                aria-label={text}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        event.preventDefault();
                        if (!event.repeat) handleClick();
                    }
                }}
            />
            {completed.includes(id) ? (
                <s class={styles.strikedText}>{text}</s>
            ) : (
                <p class={styles.text}>{text}</p>
            )}
        </div>
    );
};
export { Challenge };
