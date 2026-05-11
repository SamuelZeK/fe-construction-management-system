import { useEffect, useState } from "react";
import logo from "../../assets/yellow-hat.png";
import { Link, Outlet } from "react-router-dom";
import AllowedTo from "../AllowedTo.jsx";
import "./Header.css";

const Header = () => {
  const [windowSize, setWindowSize] = useState({ width: null, height: null });
  const [showHamburger, setShowHamburger] = useState(false);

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
            <span>Crew</span>
          </div>
        </Link>
      </div>
      <nav>
        {/* {windowSize.height} {windowSize.width} */}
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

        <Link to="/crews">
          <span>Crews</span>
        </Link>

        <Link to="/contractors">
          <span>Contractors</span>
        </Link>

        <Link to="/projects">
          <span>Projects</span>
        </Link>

        <Link to="/admins">
          <span>Admins</span>
        </Link>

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

        <Link to="/crews">
          <span>Crews</span>
        </Link>

        <Link to="/contractors">
          <span>Contractors</span>
        </Link>

        <Link to="/projects">
          <span>Projects</span>
        </Link>

        <Link to="/admins">
          <span>Admins</span>
        </Link>
      </div>
    </div>
  );
};

export default Header;
