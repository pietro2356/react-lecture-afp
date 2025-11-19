import {createContext, useContext} from "react";

export type TThemeOptions = "light" | "dark";

export interface IThemeContext {
    theme: TThemeOptions;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<IThemeContext | undefined>(undefined);

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within ThemeProvider");
    return context;
}
