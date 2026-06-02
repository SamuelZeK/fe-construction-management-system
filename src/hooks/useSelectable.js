import { useState, useEffect } from "react";
import { selectableObjsOf } from "../utils/filterHelper.js";

function useSelectable(array) {
  const [selectable, setSelectable] = useState(selectableObjsOf(array));
  useEffect(() => {
    setSelectable(selectableObjsOf(array));
  }, [array]);
  return [selectable, setSelectable];
}

export default useSelectable;
