import type { CollectionEntry } from "astro:content";
import type { FunctionComponent } from "preact";
import type { Lang } from "@/lib/types";
import { completedCount } from "@/lib/store";
import { readProgress, writeProgress, normalizeProgress } from "@/lib/progress";
import { useEffect, useMemo, useState } from "preact/hooks";
import { Challenge } from "@/components/preact/Challenge";
import type {
    DifficultyName,
    DifficultyLongName,
    CollectionName,
    CollectionLongName
} from "@/lib/categories";
import { Collectible } from "../Collectible";
import { ComplexChallenge } from "../ComplexChallenge";
import { t } from "@/i18n/translate";
import styles from "./ActionList.module.scss";

type ChallengeEntry = CollectionEntry<DifficultyLongName>;
type CollectibleEntry = CollectionEntry<CollectionLongName>;

type Props =
    | {
          type: "challenges";
          lang: Lang;
          challenges: ChallengeEntry[];
          itemsCategory: DifficultyName;
      }
    | {
          type: "collection";
          lang: Lang;
          collectibles: CollectibleEntry[];
          itemsCategory: CollectionName;
      };

const ActionList: FunctionComponent<Props> = (props) => {
    const [savedCompleted, setCompleted] = useState<string[]>([]);
    const [loadedCategory, setLoadedCategory] = useState<string | null>(null);
    const [storageError, setStorageError] = useState(false);
    const items =
        props.type === "challenges" ? props.challenges : props.collectibles;
    const completed = useMemo(
        () => normalizeProgress(savedCompleted, items),
        [savedCompleted, items]
    );

    useEffect(() => {
        const saved = readProgress(props.itemsCategory);
        setCompleted(saved ?? []);
        setStorageError(saved === null);
        setLoadedCategory(props.itemsCategory);
    }, [props.itemsCategory]);

    useEffect(() => {
        if (loadedCategory !== props.itemsCategory) return;

        completedCount.value = items.filter(({ id }) =>
            completed.includes(id)
        ).length;

        if (!storageError && !writeProgress(props.itemsCategory, completed)) {
            setStorageError(true);
        }
    }, [completed, items, loadedCategory, props.itemsCategory, storageError]);

    const { normalChallenges, hardChallenges } = useMemo(() => {
        if (props.type !== "challenges") {
            return { normalChallenges: [], hardChallenges: [] };
        }

        const sorted = [...props.challenges].sort((a, b) => {
            const aHasSubTasks = a.data.subTasks ? 1 : 0;
            const bHasSubTasks = b.data.subTasks ? 1 : 0;

            return bHasSubTasks - aHasSubTasks;
        });

        return {
            normalChallenges: sorted.filter(
                (challenge) => !challenge.data.isHard
            ),
            hardChallenges: sorted.filter((challenge) => challenge.data.isHard)
        };
    }, [props.type, items]);

    const renderChallenge = (challenge: ChallengeEntry) => {
        if (challenge.data.subTasks)
            return (
                <ComplexChallenge
                    key={challenge.id}
                    id={challenge.id}
                    text={challenge.data.name[props.lang]}
                    completed={completed}
                    setCompleted={setCompleted}
                >
                    {challenge.data.subTasks.map((subTask) => (
                        <Challenge
                            key={subTask.id}
                            id={subTask.id}
                            text={subTask.name[props.lang]}
                            completed={completed}
                            setCompleted={setCompleted}
                            subChallenge
                        />
                    ))}
                </ComplexChallenge>
            );

        return (
            <Challenge
                key={challenge.id}
                id={challenge.id}
                text={challenge.data.name[props.lang]}
                completed={completed}
                setCompleted={setCompleted}
            />
        );
    };

    return (
        <>
            {storageError && (
                <p role="alert">{t(props.lang, "progressStorageError")}</p>
            )}
            {props.type === "challenges" ? (
                <>
                    <div className={styles.normalChallenges}>
                        {normalChallenges.map(renderChallenge)}
                    </div>
                    {hardChallenges.length > 0 && (
                        <>
                            <div className={styles.hardChallenges}>
                                <h3 className={styles.hardChallengesTitle}>
                                    {t(props.lang, "hardTitle")}
                                </h3>
                                <p className={styles.hardChallengesSubtitle}>
                                    {t(props.lang, "hardSubtitle")}
                                </p>
                            </div>
                            {hardChallenges.map(renderChallenge)}
                        </>
                    )}
                </>
            ) : (
                props.collectibles.map((collectible) => (
                    <Collectible
                        key={collectible.id}
                        id={collectible.id}
                        lang={props.lang}
                        name={
                            typeof collectible.data.name === "string"
                                ? collectible.data.name
                                : collectible.data.name[props.lang]
                        }
                        hint={collectible.data.hint[props.lang]}
                        imageUrl={collectible.data.imageUrl}
                        completed={completed}
                        setCompleted={setCompleted}
                    />
                ))
            )}
        </>
    );
};

export { ActionList };
