import { useState, useEffect, createContext } from "react";
import "./Dropdown.css";

function Dropdown({ children }) {
  console.log("dropdownchildren", children);
  console.log(
    children[0].type,
    // typeof children[0].type == "function",
    children[0].type == Option,
  );
  return <div>The dropdown</div>;
}

function Option({ children }) {
  console.log("Theoption", children);
  return { children };
}

export { Option, Dropdown };
