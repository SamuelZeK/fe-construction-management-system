import { useEffect, useState } from "react";
import logo from "../../assets/yellow-hat.png";
import { Link, Outlet } from "react-router-dom";
import AllowedTo from "../AllowedTo.jsx";
import useAuth from "../../hooks/useAuth.js";
import { toTitleCase } from "../../utils/stringHelper.js";
import useWindowSize from "../../hooks/useWindowSize.js";
import useStoreContext from "../../hooks/useStoreContext.js";
import ThemeSelector from "../ThemeSelector/ThemeSelector.jsx";
import "./Header.css";
import NavLinks from "../NavLinks/NavLinks.jsx";

const Header = () => {
  const windowSize = useWindowSize();
  const user = useAuth();
  const columnNavLinkWidth = 850;
  const columnNavLink = windowSize.width < columnNavLinkWidth;
  const [showNavLink, setShowNavLink] = useState(false);
  const { signOut } = useStoreContext();
  // const theme = useTheme();

  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src={logo} />
          <div className="title">
            <span>Constr Mgmt</span>
            <span>{toTitleCase(user.role)}</span>
          </div>
        </Link>
      </div>
      <nav
        className={`${!columnNavLink ? "" : !showNavLink ? "hide" : "column"}`}
      >
        {
          <NavLinks
            links={[
              { path: "/photo", label: "Photo" },
              { path: "/deliveryRoutes", label: "Delivery Routes" },
              {
                label: "Users",
                sublinks: [
                  { path: "/crews", label: "Crews" },
                  { path: "/contractors", label: "Contractors" },
                  { path: "/admins", label: "Admins" },
                ],
              },
              { path: "/projects", label: "Projects" },
            ]}
            withWrapper={!columnNavLink}
            withArrow={true}
          />
        }
        {showNavLink && columnNavLink ? (
          <span
            className="close-column-nav-link"
            onClick={() => setShowNavLink(false)}
          >
            X
          </span>
        ) : (
          ""
        )}
      </nav>

      <span className="action-buttons">
        {!columnNavLink || (columnNavLink && showNavLink) ? (
          <button className="sign-out" onClickCapture={signOut}>
            Sign Out
          </button>
        ) : (
          <div
            className="hamburger"
            onClick={() => setShowNavLink((showNavLink) => !showNavLink)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
        {windowSize.width >= 625 || showNavLink ? <ThemeSelector /> : false}
      </span>
    </header>
  );
};

export default Header;
