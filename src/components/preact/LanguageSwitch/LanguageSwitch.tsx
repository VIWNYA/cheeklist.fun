import type { FunctionComponent, TargetedKeyboardEvent } from "preact";
import type { Lang } from "@/lib/types";
import { DEFAULT_LANG, LANGS } from "@/lib/constants";
import { useState, useRef, useEffect } from "preact/hooks";
import { useClickOutside } from "@/hooks/useClickOutside";
import LanguageSwitchIcon from "@/assets/svg/lang-switch.svg";
import styles from "./LanguageSwitch.module.scss";

const LanguageSwitch: FunctionComponent = () => {
    const [isActive, setActive] = useState(false);
    const [isDark, setDark] = useState(false);
    useEffect(() => {
        const saved = localStorage.getItem("theme");
        setDark(saved === "dark");
        isDark;
    }, []);
    const switchLang = (lang: Lang) => {
        const { pathname, search, hash } = window.location;
        const parts = pathname.split("/").filter(Boolean);
        const first = parts[0];
        if (first === lang) return;
        if (!LANGS.includes(first as Lang) && lang === DEFAULT_LANG) return;
        const hasLangPrefix = LANGS.includes(first as Lang);
        const rest = hasLangPrefix ? parts.slice(1) : parts;
        const newParts = lang === DEFAULT_LANG ? rest : [lang, ...rest];
        const newPath = "/" + newParts.join("/");
        window.location.href = `${newPath}${search}${hash}`;
    };
    const parentRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    useClickOutside(dropdownRef, parentRef, () => {
        setActive(false);
    });
    const handleClick = (lang: Lang) => {
        switchLang(lang);
        setActive(false);
    };
    const handleKeyDown = (
        e: TargetedKeyboardEvent<HTMLElement>,
        lang: Lang
    ) => {
        if (e.key === "Enter") {
            switchLang(lang);
            setActive(false);
        }
    };
    return (
        <div
            className={styles.container}
            onFocus={() => setActive(true)}
            ref={parentRef}
            tabIndex={0}
        >
            <img
                className={styles.img}
                src={LanguageSwitchIcon.src}
                alt="language icon"
            />
            {isActive && (
                <div className={styles.dropdown} ref={dropdownRef}>
                    <ul>
                        <li
                            className={styles.option}
                            onClick={() => handleClick("en")}
                            onKeyDown={(e) => handleKeyDown(e, "en")}
                            tabIndex={0}
                        >
                            EN
                        </li>
                        <li
                            className={styles.option}
                            onClick={() => handleClick("ru")}
                            onKeyDown={(e) => handleKeyDown(e, "ru")}
                            tabIndex={0}
                        >
                            RU
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};
export { LanguageSwitch };
