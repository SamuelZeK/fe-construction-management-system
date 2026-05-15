import { useState, useEffect } from "react";
import useStoreContext from "./useStoreContext.js";

function useLoadData(dataName, options) {
  console.log("from load data");
  const { getProjects, getCrews, getContractors, getAdmins } =
    useStoreContext();
  const projectMap = {
    project: getProjects,
    crews: getCrews,
    contractors: getContractors,
    admins: getAdmins,
  };
  console.log("dataLoader", projectMap[dataName]);
  const [data, setData] = useState(() => []);
  const [response, setResponse] = useState(() => null);
  //   console.log("data just after usestate", data);
  const [error, setError] = useState(() => "");
  console.log("just before", [...Object.values(options)]);
  useEffect(() => {
    console.log("inside useeffect");
    let newData = projectMap[dataName](options);
    console.log("the new data", newData);
    !newData.success ? setError(newData.message) : setData(newData.data);
  }, [...Object.values(options)]);
  console.log("error after useeffect", error);
  //   console.log("data from load", data);

  return [data, error];
}

export default useLoadData;
