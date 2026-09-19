import { Link } from "react-router-dom";
import AllowedTo, { hasPermission } from "../AllowedTo";
import LINKS from "../../config/links";
import Dropdown from "../Dropdown/Dropdown";
import "./NavLinks.css";

function NavLInksLinks(links) {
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
            withArrow={true}
            withWrapper={true}
          >
            {link.sublinks.map((sublink) => {
              console.log(sublink);
              return (
                <Link to={sublink.path}>
                  <span className="dropdown-item">{sublink.label}</span>
                </Link>
              );
            })}
          </Dropdown>
        ),
      )}
    </>
  );
}

export default NavLinks;
