export const difficulties = [
    {
        id: "easy",
        contentCollection: "easyChallenges",
        titleKey: "easy",
        descriptionKey: "easyDescription",
        color: "#6fae46"
    },
    {
        id: "normal",
        contentCollection: "normalChallenges",
        titleKey: "normal",
        descriptionKey: "normalDescription",
        color: "#ff7b00"
    },
    {
        id: "hard",
        contentCollection: "hardChallenges",
        titleKey: "hard",
        descriptionKey: "hardDescription",
        color: "#ff6467"
    },
    {
        id: "insane",
        contentCollection: "insaneChallenges",
        titleKey: "insane",
        descriptionKey: "insaneDescription",
        color: "#7468c0"
    }
] as const;

export const collections = [
    {
        id: "music-discs",
        contentCollection: "musicDiscsCollection",
        titleKey: "musicDiscs"
    },
    {
        id: "armor-trims",
        contentCollection: "armorTrimsCollection",
        titleKey: "armorTrims"
    }
] as const;

export type DifficultyCategory = (typeof difficulties)[number];
export type CollectionCategory = (typeof collections)[number];
export type DifficultyName = DifficultyCategory["id"];
export type DifficultyLongName = DifficultyCategory["contentCollection"];
export type CollectionName = CollectionCategory["id"];
export type CollectionLongName = CollectionCategory["contentCollection"];
