import {type ReactNode, useState} from "react";
import {ThemeContext, type TThemeOptions} from "./ThemeContext.tsx";

export function ThemeProvider({children}: {children: ReactNode}){
    const [theme, setTheme] = useState<TThemeOptions>("light");
    const toggleTheme = () => {
        setTheme(theme => theme === "light" ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}