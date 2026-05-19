import { useState } from "react";
import ItemList from "../../components/ItemList/ItemList.jsx";
import useAuth from "../../hooks/useAuth.js";
import useCrews from "../../hooks/useCrews.js";
import { selectedObjsOf } from "../../utils/filterHelper.js";
import useFiltered from "../../hooks/useFiltered.js";
import initialFilterOptions from "../../config/filters/crewFilters.js";
import FilterOptions from "../../components/FilterOptions/FilterOptions.jsx";
import Header from "../../components/Header/Header.jsx";
import ItemListWithFilter from "../../components/ItemListWithFilter/ItemListWithFilter.jsx";
import "./Crews.css";

function Crews(options = {}) {
  const user = useAuth();
  const [crews, error] = useCrews(options);
  const [filterOptions, setFilterOptions] = useState(initialFilterOptions);
  console.log("filterOptions", filterOptions);
  console.log;
  const filteredCrews = useFiltered(crews, filterOptions);
  console.log("filteredCrews", filteredCrews);
  console.log("double selected", selectedObjsOf(selectedObjsOf(filteredCrews)));
  const [selectedCrews, setSelectedCrews] = useState(
    selectedObjsOf(filteredCrews),
  );
  // console.log("sele")
  console.log("selectedCrews       s", selectedCrews, selectedCrews.all);
  // console.log("crews", crews)

  const [itemsListHeader, setItemsListHeader] = useState([
    "First Name",
    "Last Name",
    "Email",
  ]);
  const [itemsFieldWidth, setItemsFieldWidth] = useState([3, 3, 20, 20, 10]);
  console.log("selectedCrews", selectedCrews, selectedCrews.all);

  const onToggleCrew = (index) => {
    setSelectedCrews(selectedCrews.toggled(index));
  };

  const onToggleFilterOption = (
    toggleFilterCategory,
    toggleFilterCategoryValue,
  ) => {
    setFilterOptions(
      filterOptions.toggled(toggleFilterCategory, toggleFilterCategoryValue),
    );
  };

  console.log("crews at Crews", crews);
  return (
    <>
      <Header />
      <div className="crews">
        <h2>Cr ews</h2>
        <div className="actions">
          <button>Add Crew</button>
        </div>
        <ItemListWithFilter
          items={selectedCrews}
          itemsFieldWidth={itemsFieldWidth}
          itemsListHeader={itemsListHeader}
          onToggleItem={onToggleCrew}
          onToggleFilterOption={onToggleFilterOption}
          filterOptions={filterOptions}
        />
      </div>
    </>
  );
}

export default Crews;
