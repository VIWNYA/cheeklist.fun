import { completedCount } from "@/lib/store";
import type { FunctionComponent } from "preact";
import styles from "./ChallengeCounter.module.scss";

type Props = {
    total: number;
    title: string;
};

const ChallengeCounter: FunctionComponent<Props> = ({ total, title }) => {
    return (
        <div className={styles.container}>
            <div className={styles.progressBar}>
                <div
                    className={styles.progressBarFilling}
                    style={{
                        left: `calc(-100% + (100% / ${total} * ${completedCount.value}))`
                    }}
                />
            </div>
            <p className={styles.text}>
                {completedCount.value} / {total} {title}
            </p>
        </div>
    );
};

export { ChallengeCounter };
