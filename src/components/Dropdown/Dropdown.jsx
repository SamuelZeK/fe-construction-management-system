import { Children, useState, useEffect, useRef, useCallback } from "react";
import DropdownArrow from "../../assets/dropdown-arrow.svg?react";
import "./Dropdown.css";
import useClickOutside from "../../hooks/useClickOutside";

function useAddEventListeners(
  ref,
  dropdownShowEvent,
  dropdownHideEvent,
  showDropdown,
  hideDropdown,
  toggleDropdown,
  condition,
) {
  return useEffect(() => {
    condition = condition == null ? true : condition;
    const element = ref.current;
    console.log("element useadd", element, ref);
    if (!element || !condition) return;
    if (dropdownShowEvent == dropdownHideEvent) {
      element.addEventListener(dropdownShowEvent, toggleDropdown);
      return () =>
        element.removeEventListener(dropdownShowEvent, toggleDropdown);
    } else {
      element.addEventListener(dropdownShowEvent, showDropdown);
      element.addEventListener(dropdownHideEvent, hideDropdown);
      return () => {
        element.removeEventListener(dropdownShowEvent, showDropdown);
        element.removeEventListener(dropdownHideEvent, hideDropdown);
      };
    }
  }, []);
}

function DropdownWrapper({
  children,
  hidden,
  autoWidth,
  useAddEventListenersWithArguments,
  hideDropdown,
  hideOnUnfocus,
  className,
}) {
  const dropdownWrapperRef = useRef();
  useClickOutside(dropdownWrapperRef, () => {
    if (hideOnUnfocus) hideDropdown();
  });
  useAddEventListenersWithArguments(dropdownWrapperRef);
  console.log("dropdownWrapperRef", dropdownWrapperRef);

  return (
    <span ref={dropdownWrapperRef} className={`dropdown-wrapper ${className}`}>
      {children}
    </span>
  );
}

//

//

//

function Dropdown({
  dropdownShowEvent,
  dropdownHideEvent,
  withWrapper,
  autoWidth,
  withArrow,
  hideOnUnfocus,
  className,
  menuElement,
  children,
}) {
  const [hidden, setHidden] = useState(true);
  hideOnUnfocus = hideOnUnfocus == null ? true : hideOnUnfocus;
  const dropdownMenuRef = useRef();

  const dropdownMenu = (
    <span
      ref={dropdownMenuRef}
      className={`dropdown-menu ${!withWrapper ? className : ""} ${!withArrow ? "dropdown-arrow" : ""}`}
    >
      {menuElement}
      {withArrow ? <DropdownArrow className="dropdown-arrow" /> : false}
    </span>
  );

  const dropdownItemClass = `dropdown-item dropdown-item-${hidden ? "hidden" : "visible"}`;

  const dropdownItems = Children.map(children, (child) => (
    <child.type
      {...child.props}
      className={`${child.props.className} ${dropdownItemClass}`}
    />
  ));

  const showDropdown = useCallback(function (e) {
    console.log("from showDropdown", e.target);
    // if (e.target !== e.currentTarget) return;
    setHidden(false);
    console.log("e.target", e.target);
    // e.stopPropagation();
  });

  const hideDropdown = useCallback(function (e) {
    console.log("from hideDropdown", e.target);
    // if (e.target !== e.currentTarget) return;
    setHidden(true);
    console.log("e.target", e.target);
    // e.stopPropagation();
  });

  const toggleDropdown = useCallback(function (e) {
    console.log("from toggleDropdown", e.target);
    // if (e.target !== e.currentTarget) return;
    setHidden((hidden) => !hidden);
    console.log("e.target", e.target);
    // e.stopPropagation();
  });

  //

  console.log("dropdownMenuRef", dropdownMenuRef);

  const useAddEventListenersWithArguments = useCallback((ref, condition) =>
    useAddEventListeners(
      ref,
      dropdownShowEvent,
      dropdownHideEvent,
      showDropdown,
      hideDropdown,
      toggleDropdown,
      condition,
    ),
  );

  useAddEventListenersWithArguments(dropdownMenuRef, !withWrapper);
  console.log("hidden", hidden);

  return withWrapper ? (
    <DropdownWrapper
      useAddEventListenersWithArguments={useAddEventListenersWithArguments}
      hidden={hidden}
      hideOnUnfocus={hideOnUnfocus}
      hideDropdown={() => setHidden(true)}
      className={className}
    >
      {dropdownMenu}
      {!hidden ? (
        <span className="dropdown-items">{dropdownItems}</span>
      ) : (
        false
      )}
    </DropdownWrapper>
  ) : (
    <>
      {dropdownMenu}
      {!hidden ? dropdownItems : false}
    </>
  );
}

export default Dropdown;
