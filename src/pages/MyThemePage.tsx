import {type IThemeContext, useTheme} from "../core/context/ThemeContext.tsx";

function MyThemePage() {
    const {theme, toggleTheme}: IThemeContext = useTheme();

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         toggleTheme();
    //     }, 500);
    //
    //     return () => clearInterval(interval);
    // })

    return (
        <div
            style={{
                background: theme === "light" ? "#f3f3f3" : "#333",
                color: theme === "light" ? "#000" : "#f3f3f3",
            }}
        >
            <h1>Tema attuale: {theme}</h1>
            <button onClick={toggleTheme}>Toggle theme</button>
        </div>
    )
}

export default MyThemePage;