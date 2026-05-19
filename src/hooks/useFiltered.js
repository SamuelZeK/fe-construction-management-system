import { useState, useEffect } from "react";

function useFiltered(initialValue, filterValue) {
  // const filter =()=>
  //   const initial = useMemo(() => initialValue);
  const [filteredValue, setFilteredValue] = useState(initialValue);
  useEffect(() => {
    const newFilteredValue = initialValue.filter((v) =>
      Object.keys(filterValue).some(
        (name) => filterValue[name].values[filterValue[name].check(v)].value,
      ),
    );
    setFilteredValue(newFilteredValue);
    // for (let value in filteredValue) {
    //     for (let filterName in filterValue) {
    //         const fn = filterValue[filterName];

    //     }
    // }
    console.log(
      "filter values",
      Object.values(filterValue).flatMap((valueObj) =>
        Object.values(valueObj.values).map((obj) => obj.value),
      ),
    );
  }, [
    ...Object.values(filterValue).flatMap((valueObj) =>
      Object.values(valueObj.values).map((obj) => obj.value),
    ),
    initialValue,
  ]);
  return filteredValue;
}

export default useFiltered;
