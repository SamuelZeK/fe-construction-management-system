import { Link } from "react-router-dom";
import AllowedTo, { hasPermission } from "../AllowedTo";
import LINKS from "../../config/links";
import Dropdown from "../Dropdown/Dropdown";
import "./NavLinks.css";

function NavLinks({ links, withWrapper, withArrow }) {
  const permittedLinks = links
    .filter((link) =>
      link.path
        ? hasPermission(LINKS[link.path].resource, LINKS[link.path].action)
        : link.sublinks.filter((sublink) =>
            hasPermission(
              LINKS[sublink.path].resource,
              LINKS[sublink.path].action,
            ),
          ).length > 0,
    )
    .map((link) => {
      if (link.path) return link;
      const filteredSublinks = link.sublinks.filter((sublink) =>
        hasPermission(LINKS[sublink.path].resource, LINKS[sublink.path].action),
      );
      const filteredLink =
        filteredSublinks.length > 1
          ? { ...link, sublinks: filteredSublinks }
          : { ...filteredSublinks[0] };
      return filteredLink;
    });
  return (
    <>
      {permittedLinks.map((link) =>
        link.path ? (
          <span>
            <Link to={link.path}>{link.label}</Link>
          </span>
        ) : (
          <Dropdown
            className="down-arrow"
            dropdownShowEvent="mouseenter"
            dropdownHideEvent="mouseleave"
            menuElement={link.label}
            withArrow={withArrow}
            withWrapper={withWrapper}
          >
            {link.sublinks.map((sublink) => {
              console.log(sublink);
              return (
                <span className="dropdown-item">
                  <Link to={sublink.path}>{sublink.label}</Link>
                </span>
              );
            })}
          </Dropdown>
        ),
      )}
    </>
  );
}

export default NavLinks;
