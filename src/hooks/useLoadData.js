import { useEffect } from "react";
import { useStoreContext } from "./useStoreContext.js";

function useLoadData(data, options) {
  const { getProjects, getCrews, getContractors, getAdmins } =
    useStoreContext();
  const projectMap = {
    project: getProjects,
    crews: getCrews,
    contractors: getContractors,
    admins: getAdmins,
  };
  useEffect(() => {
    projectMap[data](options);
  }, []);
}
