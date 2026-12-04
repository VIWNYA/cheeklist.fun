type ProgressItem = {
    id: string;
    data: { name: unknown; subTasks?: { id: string }[] | undefined };
};

export const readProgress = (category: string): string[] | null => {
    try {
        const saved = window.localStorage.getItem(`completed-${category}`);
        if (saved === null) return [];

        const parsed: unknown = JSON.parse(saved);
        if (
            !Array.isArray(parsed) ||
            !parsed.every((id): id is string => typeof id === "string")
        ) {
            return null;
        }

        return [...new Set(parsed)];
    } catch {
        return null;
    }
};

export const writeProgress = (
    category: string,
    completed: string[]
): boolean => {
    try {
        window.localStorage.setItem(
            `completed-${category}`,
            JSON.stringify(completed)
        );
        return true;
    } catch {
        return false;
    }
};

export const normalizeProgress = (
    completed: string[],
    items: ProgressItem[]
): string[] => {
    const saved = new Set(completed);
    const result = new Set<string>();

    for (const item of items) {
        const subTasks = item.data.subTasks;
        if (subTasks) {
            for (const subTask of subTasks) {
                if (saved.has(subTask.id)) result.add(subTask.id);
            }
            if (
                subTasks.length > 0 &&
                subTasks.every(({ id }) => saved.has(id))
            ) {
                result.add(item.id);
            }
        } else if (saved.has(item.id)) {
            result.add(item.id);
        }
    }

    return [...result];
};
