import useStoreContext from "./useStoreContext.js";
import { useMemo } from "react";

function useAuth() {
  const { firstName, lastName, role, email } = useStoreContext();
  const user = useMemo(
    () => ({ firstName, lastName, role, email }),
    [firstName, lastName, role, email],
  );
  return user;
}

export default useAuth;
