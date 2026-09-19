import { useState, useEffect } from "react";
import ItemList from "../../components/ItemList/ItemList.jsx";
import useAuth from "../../hooks/useAuth.js";
import useLoadData from "../../hooks/useLoadData.js";
import { selectableObjsOf } from "../../utils/filterHelper.js";
import useFiltered from "../../hooks/useFiltered.js";
import initialFilterOptions from "../../config/filters/contractorFilters.js";
import FilterOptions from "../../components/FilterOptions/FilterOptions.jsx";
import Header from "../../components/Header/Header.jsx";
import ItemListWithFilter from "../../components/ItemListWithFilter/ItemListWithFilter.jsx";
import "./Contractors.css";
import useSelectable from "../../hooks/useSelectable.js";
import useStoreContext from "../../hooks/useStoreContext.js";

function Contractors(options = {}) {
  const { getContractors } = useStoreContext();

  const user = useAuth();
  const [contractors, error] = useLoadData("contractors", options);
  const [filterOptions, setFilterOptions] = useState(initialFilterOptions);
  const filteredContractors = useFiltered(contractors, filterOptions);
  const [selectableContractors, setSelectableContractors] =
    useSelectable(filteredContractors);
  console.log("filteredContractors", filteredContractors);
  console.log("selectableContractors", selectableContractors);

  const itemsListHeader = [
    "First Name",
    "Last Name",
    "Email",
    "Projects",
    "Active",
  ];
  const contractorFields = [
    "firstName",
    "lastName",
    "email",
    "projects",
    "active",
  ];
  const itemsFieldWidth = [3, 3, 20, 20, 30, 11, 10];

  const onToggleContractors = (index) => {
    setSelectableContractors(selectableContractors.toggled(index));
  };

  const onToggleFilterOption = (
    toggleFilterCategory,
    toggleFilterCategoryValue,
  ) => {
    setFilterOptions(
      filterOptions.toggled(toggleFilterCategory, toggleFilterCategoryValue),
    );
  };

  useEffect(() => {
    const func = async () => {
      console.log("here are the contractors", await getContractors());
      return () => {};
    };
    func();
  });

  return (
    <>
      <Header />
      <div className="contractors">
        <h2>Cr ews</h2>
        <div className="actions">
          <button>Add Contractors</button>
          <button>Give instructions</button>
          <button>Deactivate accounts</button>
        </div>
        <ItemListWithFilter
          items={selectableContractors}
          itemFields={contractorFields}
          itemsFieldWidth={itemsFieldWidth}
          itemsListHeader={itemsListHeader}
          onToggleItem={onToggleContractors}
          onToggleFilterOption={onToggleFilterOption}
          filterOptions={filterOptions}
        />
      </div>
    </>
  );
}

export default Contractors;
