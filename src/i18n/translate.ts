import { messages, type MessageKey } from "./messages";
import type { Lang } from "@/lib/types";

export const t = (lang: Lang, key: MessageKey): string => messages[lang][key];
