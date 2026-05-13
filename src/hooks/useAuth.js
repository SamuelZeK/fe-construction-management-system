import useStoreContext from "./useStoreContext.js";

function useAuth() {
  const { firstName, lastName, role, email } = useStoreContext();
  const user = { firstName, lastName, role, email };
  return user;
}

export default useAuth;
