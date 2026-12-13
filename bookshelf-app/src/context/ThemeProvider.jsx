import { useEffect } from "react";
import { ThemeContext } from "./ThemeContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage("theme", "light");

    function toggleTheme() {
        setTheme((prev) => prev === "light" ? "dark" : "light");
    }

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const value = {
        theme,
        toggleTheme
    };

    return (
        <ThemeContext value={value}>
            {children}
        </ThemeContext>
    );
}
