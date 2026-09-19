import useAuth from "../hooks/useAuth.js";
import ROLES from "../config/roles.js";
import { Navigate } from "react-router-dom";

export function hasPermission(resource, action, data, user) {
  console.log("user is", user);
  if (resource == null || action == null) return true;
  if (user == undefined) user = useAuth();
  console.log(user);
  if (!user.isLoggedIn) return false;
  const role = ROLES[user.role];
  if (!role[resource]) return false;
  const permission = role[resource][action];
  if (permission == null) return false;
  if (typeof permission == "boolean") return permission;
  return data != null && permission(user, data);
}

function AllowedTo({ children, resource, data, action, no = false }) {
  return hasPermission(resource, action, data) ? (
    children
  ) : no ? (
    <Navigate to={no} />
  ) : (
    false
  );
}

export default AllowedTo;
