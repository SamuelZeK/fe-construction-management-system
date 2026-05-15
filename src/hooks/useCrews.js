// import { useState, useEffect, useMemo } from "react";
import useLoadData from "./useLoadData";

function useCrews(options) {
  //   console.log("is options undefined", options);
  return useLoadData("crews", options);
}

export default useCrews;
