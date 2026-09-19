import useLoadData from "./useLoadData";

function useCrews(options) {
  const loadData = useLoadData("crews", options);
  return loadData;
}

export default useCrews;
