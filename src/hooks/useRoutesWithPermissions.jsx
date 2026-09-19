import { useRoutes } from "react-router-dom";
import AllowedTo from "../components/AllowedTo";
import LINKS from "../config/links";

function useRoutesWithPermissions(routes) {
  return useRoutes(
    routes.map((route) => ({
      path: route.path.length > 1 ? route.path.slice(1) : route.path,
      element: (
        <AllowedTo
          resource={LINKS[route.path].resource}
          action={LINKS[route.path].action}
          no={route.no}
        >
          {route.element}
        </AllowedTo>
      ),
    })),
  );
}

export default useRoutesWithPermissions;
