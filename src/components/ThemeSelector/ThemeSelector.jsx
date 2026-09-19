import React from "react";
import { useTheme, useChangeTheme } from "../../hooks/useTheme.js";
import LightTheme from "../../assets/sun.svg?react";
import DarkTheme from "../../assets/moon.svg?react";
import SystemTheme from "../../assets/sun_moon.svg?react";
import Dropdown from "../Dropdown/Dropdown.jsx";
import "./ThemeSelector.css";

const themeMap = { system: SystemTheme, light: LightTheme, dark: DarkTheme };

function ThemeSelector() {
  const theme = useTheme();
  const changeTheme = useChangeTheme();
  return (
    <>
      {/*<span className="theme-selector">
        <span className="current-theme">{themeMap[theme]}</span>
        <span className="themes-list">
          {Object.keys(themeMap).map((theme) => (
            <span onClick={()=>changeTheme(theme)} className="theme">
              {theme}
              {themeMap[theme]} 
            </span>
          ))}
        </span>
      </span> */}
      <Dropdown
        className="theme-selector"
        dropdownShowEvent="click"
        dropdownHideEvent="click"
        menuElement={
          <span className="current-theme">
            {theme}
            {themeMap[theme]()}
          </span>
        }
        withWrapper={true}
      >
        {Object.keys(themeMap).map((theme) => (
          <span onClick={() => changeTheme(theme)} className="theme">
            {theme}
            {themeMap[theme]()}
          </span>
        ))}
      </Dropdown>
    </>
  );
}

export default ThemeSelector;
