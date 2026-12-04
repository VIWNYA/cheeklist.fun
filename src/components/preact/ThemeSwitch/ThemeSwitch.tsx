import type { FunctionComponent, TargetedKeyboardEvent } from "preact";
import type { Theme } from "@/lib/types";
import { useEffect, useState } from "preact/hooks";
import DarkThemeIcon from "@/assets/svg/dark-theme.svg";
import LightThemeIcon from "@/assets/svg/light-theme.svg";
import styles from "./ThemeSwitch.module.scss";

const ThemeSwitch: FunctionComponent = () => {
    const [theme, setTheme] = useState<Theme>(null);
    useEffect(() => {
        setTheme(
            document.documentElement.dataset.theme === "dark" ? "dark" : "light"
        );
    }, []);
    useEffect(() => {
        if (!theme) return;
        const html = document.documentElement;
        html.classList.add("no-transition");
        requestAnimationFrame(() => {
            html.dataset.theme = theme;
            localStorage.setItem("theme", theme);
            requestAnimationFrame(() => {
                html.classList.remove("no-transition");
            });
        });
    }, [theme]);
    const toggleTheme = (e?: TargetedKeyboardEvent<HTMLElement>) => {
        if ((e && e.key === "Enter") || !e) {
            setTheme((prev) => (prev === "dark" ? "light" : "dark"));
        }
    };
    return (
        <div
            className={styles.container}
            onClick={() => toggleTheme()}
            onKeyDown={(e) => toggleTheme(e)}
            tabIndex={0}
        >
            {theme === "dark" ? (
                <img
                    className={styles.img}
                    src={DarkThemeIcon.src}
                    alt="moon icon"
                />
            ) : (
                <img
                    className={styles.img}
                    src={LightThemeIcon.src}
                    alt="sun icon"
                />
            )}
        </div>
    );
};
export { ThemeSwitch };
