import { useEffect, useState } from "react";
import logo from "../../assets/yellow-hat.png";
import { Link, Outlet } from "react-router-dom";
import AllowedTo from "../AllowedTo.jsx";
import useAuth from "../../hooks/useAuth.js";
import { toTitleCase } from "../../utils/stringHelper.js";
import "./Header.css";

const Header = () => {
  const [windowSize, setWindowSize] = useState({ width: null, height: null });
  const [showHamburger, setShowHamburger] = useState(false);
  const user = useAuth();

  useEffect(() => {
    if (!window) undefined;
    function handleResize() {
      console.log(
        "from handleResize",
        window.innerHeight,
        window.innerWidth,
        windowSize.height,
        windowSize.width,
      );
      window.innerWidth >= 1024 && setShowHamburger(false);
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }
    window.addEventListener("resize", handleResize);
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return windowSize.width >= 1024 || !showHamburger ? (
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
        <div className="hamburger" onClick={() => setShowHamburger(true)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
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
          onClick={() => setShowHamburger(false)}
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

export default Header;
