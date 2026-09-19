import { useEffect, useState } from "react";
import logo from "../../assets/yellow-hat.png";
import { Link, Outlet } from "react-router-dom";
import AllowedTo from "../AllowedTo.jsx";
import useAuth from "../../hooks/useAuth.js";
import { toTitleCase } from "../../utils/stringHelper.js";
import { useWindowSize } from "../../hooks/useWindowSize.js";
import "./Header2.css";

const Header2 = () => {
  const windowSize = useWindowSize();
  const [showHamburgerItems, setShowHamburgerItems] = useState(false);
  const user = useAuth();

  useEffect(() => {
    if (windowSize.width >= 1024) setShowHamburgerItems(false);
  }, [windowSize]);
  return windowSize.width >= 1250 || !showHamburgerItems ? (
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
      <nav>
        {windowSize.width >= 1250 ? (
          <>
            <AllowedTo resource="platform" action="access">
              <Link to="/photo">
                <span>Photo</span>
              </Link>
            </AllowedTo>
            <AllowedTo resource="platform" action="access">
              <Link to="/deliveryRoutes">
                <span>DeliveryRoutes</span>
              </Link>
            </AllowedTo>
            <AllowedTo resource="crews" action="view">
              <Link to="/crews">
                <span>Crews</span>
              </Link>
            </AllowedTo>
            <AllowedTo resource="contractors" action="view">
              <Link to="/contractors">
                <span>Contractors</span>
              </Link>
            </AllowedTo>
            <AllowedTo resource="projects" action="view">
              <Link to="/projects">
                <span>Projects</span>
              </Link>
            </AllowedTo>
            <AllowedTo resource="admins" action="view">
              <Link to="/admins">
                <span>Admins</span>
              </Link>
            </AllowedTo>
          </>
        ) : (
          <div
            className="hamburger"
            onClick={() => setShowHamburgerItems(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </nav>
    </header>
  ) : (
    <div className="hamburger-drawer">
      <div className="hamburger-header">
        <Link to="/">
          <img src={logo} />
          Constr Mgmt
        </Link>
        <div
          className="close-hamburger"
          onClick={() => setShowHamburgerItems(false)}
        >
          x
        </div>
      </div>
      <div className="hamburger-items">
        {/* <AllowedTo resource="crews" action="view">
              <span>Crews</span>
            </AllowedTo>
            <AllowedTo resource="contractors" action="view">
              <span>Contractors</span>
            </AllowedTo>
            <AllowedTo resource="projects" action="view">
              <span>Projects</span>
            </AllowedTo>
            <AllowedTo resource="admins" action="view">
              <span>Admins</span>
            </AllowedTo> */}

        <AllowedTo resource="crews" action="view">
          <Link to="/crews">
            <span>Crews</span>
          </Link>
        </AllowedTo>
        <AllowedTo resource="contractors" action="view">
          <Link to="/contractors">
            <span>Contractors</span>
          </Link>
        </AllowedTo>
        <AllowedTo resource="projects" action="view">
          <Link to="/projects">
            <span>Projects</span>
          </Link>
        </AllowedTo>

        <AllowedTo resource="admins" action="view">
          <Link to="/admins">
            <span>Admins</span>
          </Link>
        </AllowedTo>
      </div>
    </div>
  );
};

export default Header2;
