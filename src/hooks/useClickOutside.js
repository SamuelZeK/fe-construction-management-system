import { useEffect } from "react";

function useClickOutside(ref, onClickOutside) {
  const handleOnClickOutside = (e) => {
    const element = ref.current;
    if (element && !element.contains(e.target))
      onClickOutside && onClickOutside(e);
  };
  return useEffect(() => {
    document.addEventListener("click", handleOnClickOutside, true);
    return () =>
      document.removeEventListener("click", handleOnClickOutside, true);
  }, [onClickOutside]);
}

export default useClickOutside;
