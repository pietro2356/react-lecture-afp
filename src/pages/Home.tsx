import {type IThemeContext, useTheme} from "../core/context/ThemeContext.tsx";

export default function Home() {
    const {theme, toggleTheme}: IThemeContext = useTheme();
    return (
        <div
            style={{
                background: theme === "light" ? "#f3f3f3" : "#333",
                color: theme === "light" ? "#000" : "#f3f3f3",
            }}
        >
            <h1>Home Page</h1>
            <p>Current theme: {theme}</p>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    );
}