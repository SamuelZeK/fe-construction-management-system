const LINKS = {
  "/": { resource: "platform", action: "access" },
  "/login": { resource: null, action: null },
  "/def": { resource: "platform", action: "access" },
  "/photo": { resource: "platform", action: "access" },
  "/deliveryRoutes": { resource: "platform", action: "access" },
  "/projects": { resource: "projects", action: "access" },
  "/crews": { resource: "crews", action: "view" },
  "/contractors": { resource: "contractors", action: "view" },
  "/admins": { resource: "admins", action: "view" },
  "/createUser": { resource: "platform", action: "access" },
};

export default LINKS;
