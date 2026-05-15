import { useState, useEffect } from "react";

function useFiltered(initialValue, filterValue) {
  // const filter =()=>
  //   const initial = useMemo(() => initialValue);
  const [filteredValue, setFilteredValue] = useState(initialValue);
  useEffect(() => {
    const newFilteredValue = initialValue.map((v) =>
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
  }, [
    ...Object.values(filterValue).flatMap((valueObj) =>
      Object.values(valueObj.values).map((obj) => obj.value),
    ),
    initialValue,
  ]);
}

export default useFiltered;
