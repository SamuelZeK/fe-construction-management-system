import useStoreContext from "./useStoreContext.js";
import { useMemo } from "react";

function useAuth() {
  const { firstName, lastName, role, email, token } = useStoreContext();
  const isLoggedIn = token != null;
  const user = useMemo(
    () => ({ firstName, lastName, role, email, isLoggedIn }),
    [firstName, lastName, role, email, isLoggedIn],
  );
  return user;
}

export default useAuth;
