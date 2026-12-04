import type { Lang } from "./types";

export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formatDate = (date: string, locale: Lang): string => {
    const currentDate = new Date(date).toLocaleDateString(locale);
    return currentDate;
};
