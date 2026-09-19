import { useContext } from "react";

import { StoreContext } from "../contexts/StoreContext";

export default function useStoreContext() {
  return useContext(StoreContext);
}
