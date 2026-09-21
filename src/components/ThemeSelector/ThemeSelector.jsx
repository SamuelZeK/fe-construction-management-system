import React, { createElement } from "react";
import { useTheme, useChangeTheme } from "../../hooks/useTheme.js";
import LightTheme from "../../assets/sun.svg?react";
import DarkTheme from "../../assets/moon.svg?react";
import SystemTheme from "../../assets/sun_moon.svg?react";
import Dropdown from "../Dropdown/Dropdown.jsx";
import "./ThemeSelector.css";

const themeMap = { light: LightTheme, dark: DarkTheme, system: SystemTheme };

function ThemeSelector() {
  const currentTheme = useTheme();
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
            {/* {theme} */}
            {/* {themeMap[theme]({ className: "icon" })} */}
            {createElement(themeMap[currentTheme], { className: "icon" })}
          </span>
        }
        withWrapper={true}
        // capture={true}
      >
        {Object.keys(themeMap).map((theme) => (
          <span
            onClickCapture={() => {
              console.log("on click from ", theme);
              changeTheme(theme);
            }}
            className={`theme ${theme == currentTheme ? "current" : ""}`}
          >
            {theme[0].toUpperCase() + theme.slice(1).toLowerCase()}
            {createElement(themeMap[theme], { className: "icon" })}
          </span>
        ))}
      </Dropdown>
    </>
  );
}

export default ThemeSelector;
