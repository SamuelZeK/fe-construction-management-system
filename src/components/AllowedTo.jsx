import { useAuth } from "../hooks/useAuth.js";
import ROLES from "../config/roles.js";

function hasPermission(user, resource, data, action) {
  return (
    user &&
    user.roles.some((role) => {
      const permission = ROLES[role][resource][action];
      if (permission == null) return false;
      if (typeof permission == "boolean") return permission;
      return data != null && permission(user, data);
    })
  );
}

function AllowedTo({ children, resource, data, action, no = false }) {
  const user = useAuth();
  return hasPermission(user, resource, data, action) ? children : no;
}

export default AllowedTo;
