import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext.jsx";

function useTheme() {
  return useContext(ThemeContext).theme;
}

function useChangeTheme() {
  return useContext(ThemeContext).changeTheme;
}

export { useTheme, useChangeTheme };
