import { useState } from "react";
import Header from "../Header/Header.jsx";
import "./AppShell.css";
import useWindowSize from "../../hooks/useWindowSize.js";
function AppShell({
  title,
  subtitle,
  mainContent,
  sidebar,
  actionMenus,
  className,
}) {
  const [showSidebar, setShowSidebar] = useState(false);
  const toggleSidebar = () => setShowSidebar((showSidebar) => !showSidebar);
  const windowSize = useWindowSize();
  const mobileViewWidth = 850;
  const mobileView = windowSize.width < mobileViewWidth;
  //   sidebar = true;
  //   actionMenu = true;
  // subtitle = "Subtitle";
  return (
    <>
      <Header />
      <div className={`body-area ${className}`}>
        <div className="title-content">{title}</div>
        {subtitle ? <div className="subtitle-content">{subtitle}</div> : false}
        {actionMenus ? (
          <span className="action-menus">
            {actionMenus.map((actionMenu) => {
              if (actionMenu.when())
                return <span className="action-menu">{actionMenu.elem}</span>;
            })}
          </span>
        ) : (
          false
        )}
        <div
          className={`main-content ${mobileView ? "mobile-view" : ""} ${!!sidebar ? "only" : ""}`}
        >
          {mainContent}
          {mobileView && !showSidebar ? (
            <span className="toggle-sidebar" onClick={toggleSidebar}>
              &gt;
            </span>
          ) : (
            false
          )}
        </div>
        {!!sidebar ? (
          <div
            className={`sidebar ${mobileView ? "mobile-view" : ""} ${mobileView && !showSidebar ? "hidden" : ""}`}
          >
            {sidebar}
            {mobileView && showSidebar ? (
              <span className="toggle-sidebar" onClick={toggleSidebar}>
                &lt;
              </span>
            ) : (
              false
            )}
          </div>
        ) : (
          false
        )}
      </div>
    </>
  );
}
export default AppShell;
