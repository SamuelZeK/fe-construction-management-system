import {
  Children,
  useState,
  useEffect,
  useRef,
  useCallback,
  forwardRef,
} from "react";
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
  capture,
) {
  return useEffect(() => {
    condition = condition == null ? true : condition;
    const element = ref.current;
    console.log("ref", ref, dropdownShowEvent, dropdownHideEvent);
    console.log("element useadd", element, ref);
    if (!element || !condition) return;
    if (dropdownShowEvent == dropdownHideEvent) {
      element.addEventListener(dropdownShowEvent, toggleDropdown, capture);
      return () =>
        element.removeEventListener(dropdownShowEvent, toggleDropdown, capture);
    } else {
      element.addEventListener(dropdownShowEvent, showDropdown, capture);
      element.addEventListener(dropdownHideEvent, hideDropdown, capture);
      return () => {
        element.removeEventListener(dropdownShowEvent, showDropdown, capture);
        element.removeEventListener(dropdownHideEvent, hideDropdown, capture);
      };
    }
  });
}

//

//

const DropdownWrapper = forwardRef(function (
  {
    children,
    hidden,
    autoWidth,
    useAddEventListenersWithArguments,
    hideDropdown,
    hideOnUnfocus,
    className,
  },
  ref,
) {
  // useClickOutside(ref, () => {
  //   if (hideOnUnfocus) hideDropdown();
  // });
  // useAddEventListenersWithArguments(ref);
  console.log("dropdownWrapperRef", ref);

  return (
    <span ref={ref} className={`dropdown-wrapper ${className}`}>
      {children}
    </span>
  );
});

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
  capture,
  children,
}) {
  const [hidden, setHidden] = useState(true);
  hideOnUnfocus = hideOnUnfocus == null ? true : hideOnUnfocus;
  capture = !!capture;
  const dropdownMenuRef = useRef();
  const dropdownWrapperRef = useRef();

  const dropdownMenu = (
    <span
      ref={dropdownMenuRef}
      className={`dropdown-menu ${!withWrapper ? className : ""}`}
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
    setHidden(false);
    console.log("e.target", e.target);
  });

  const hideDropdown = useCallback(function (e) {
    console.log("from hideDropdown", e.target);
    setHidden(true);
    console.log("e.target", e.target);
  });

  const toggleDropdown = useCallback(function (e) {
    console.log("from toggleDropdown", e.target);
    setHidden((hidden) => !hidden);
    console.log("e.target", e.target);
  });

  //

  console.log("dropdownMenuRef", dropdownMenuRef);

  const useAddEventListenersWithArguments = useCallback(
    (ref, dropdownShowEvent, dropdownHideEvent, condition, capture) =>
      useAddEventListeners(
        ref,
        dropdownShowEvent,
        dropdownHideEvent,
        showDropdown,
        hideDropdown,
        toggleDropdown,
        condition,
        capture,
      ),
  );
  useClickOutside(dropdownWrapperRef, (e) => {
    if (hideOnUnfocus) hideDropdown(e);
  });
  useAddEventListenersWithArguments(
    dropdownMenuRef,
    "click",
    "click",
    !withWrapper,
  );
  useAddEventListenersWithArguments(
    dropdownWrapperRef,
    dropdownShowEvent,
    dropdownHideEvent,
  );
  console.log("hidden", hidden);

  return withWrapper ? (
    <DropdownWrapper
      useAddEventListenersWithArguments={useAddEventListenersWithArguments}
      hidden={hidden}
      hideOnUnfocus={hideOnUnfocus}
      hideDropdown={() => setHidden(true)}
      className={className}
      ref={dropdownWrapperRef}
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
