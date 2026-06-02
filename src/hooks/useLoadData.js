import { useState, useEffect } from "react";
import useStoreContext from "./useStoreContext.js";

function useLoadData(dataName, options) {
  console.log("from useloaddata", dataName);
  if (!dataName) return [[], ""];
  const { getProjects, getNewUsers, getCrews, getContractors, getAdmins } =
    useStoreContext();
  const projectMap = {
    projects: getProjects,
    newUsers: getNewUsers,
    crews: getCrews,
    contractors: getContractors,
    admins: getAdmins,
  };
  const [data, setData] = useState([]);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    projectMap[dataName](options).then((newData) => {
      if (newData.success) {
        console.log("new data", newData, newData.data);
        setData(newData.data);
      } else {
        setError(newData.message);
        setData([]);
      }
    });
  }, [JSON.stringify(options)]);

  return [data, error];
}

export default useLoadData;
