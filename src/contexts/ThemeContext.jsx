import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
} from "react";

const ThemeContext = createContext("system");

function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState("system");
  const mediaQueryList = window.matchMedia("(prefers-color-scheme: dark)");

  function changeTheme(colorTheme) {
    setTheme(colorTheme);
  }

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme == "system" ? (mediaQueryList.matches ? "dark" : "light") : theme,
    );
  }, [theme]);

  const contextValue = { theme, changeTheme };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContextProvider, ThemeContext };
