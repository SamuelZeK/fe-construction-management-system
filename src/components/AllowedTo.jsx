import useAuth from "../hooks/useAuth.js";
import ROLES from "../config/roles.js";
import { Navigate } from "react-router-dom";

function hasPermission(user, resource, data, action) {
  if (!user) return false;
  const role = ROLES[user.role];
  if (!role[resource]) return false;
  const permission = role[resource][action];
  if (permission == null) return false;
  if (typeof permission == "boolean") return permission;
  return data != null && permission(user, data);
}

function AllowedTo({ children, resource, data, action, no = false }) {
  const user = useAuth();
  // console.log("from allowed to");
  // console.log(user);
  return hasPermission(user, resource, data, action) ? (
    children
  ) : typeof no == "string" ? (
    <Navigate to={no} />
  ) : (
    no
  );
}

export default AllowedTo;
