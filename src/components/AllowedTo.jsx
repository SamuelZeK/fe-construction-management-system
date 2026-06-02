import useAuth from "../hooks/useAuth.js";
import ROLES from "../config/roles.js";
import { Navigate } from "react-router-dom";

function hasPermission(user, resource, data, action) {
  console.log("user is", user);
  if (!user || !user.role) return false;
  const role = ROLES[user.role];
  if (!role[resource]) return false;
  const permission = role[resource][action];
  if (permission == null) return false;
  if (typeof permission == "boolean") return permission;
  return data != null && permission(user, data);
}

function AllowedTo({
  children,
  resource,
  data,
  action,
  no = false,
  noAuth = false,
}) {
  const user = useAuth();
  // console.log("from allowed to");
  // console.log(user);
  let redirectDestination = user ? no : noAuth;
  return hasPermission(user, resource, data, action) ? (
    children
  ) : typeof redirectDestination == "string" ? (
    <Navigate to={redirectDestination} />
  ) : (
    redirectDestination
  );
}

export default AllowedTo;
