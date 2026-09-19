import { useState, useEffect } from "react";

function useFiltered(initialValue, filterValue) {
  const [filteredValue, setFilteredValue] = useState(initialValue);
  useEffect(() => {
    const newFilteredValue = initialValue.filter((v) => {
      return Object.keys(filterValue).some((name) => {
        return filterValue[name].values[filterValue[name].check(v)].value;
      });
    });
    setFilteredValue(newFilteredValue);
  }, [
    ...Object.values(filterValue).flatMap((valueObj) =>
      Object.values(valueObj.values).map((obj) => obj.value),
    ),
    initialValue,
  ]);
  return filteredValue;
}

export default useFiltered;
