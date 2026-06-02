import { useState } from "react";
import { Link } from "react-router-dom";
import initialFilterOptions from "../../config/filters/newUsersFilters.js";
import Header from "../../components/Header/Header.jsx";
import ItemListWithFilter from "../../components/ItemListWithFilter/ItemListWithFilter.jsx";
import AllowedTo from "../../components/AllowedTo.jsx";
import useAuth from "../../hooks/useAuth.js";
import useLoadData from "../../hooks/useLoadData.js";
import useFiltered from "../../hooks/useFiltered.js";
import useSelectable from "../../hooks/useSelectable.js";
import "./NewUsers.css";

function NewUsers() {
  const user = useAuth();
  const [newUsers, error] = useLoadData("newUsers", options);
  const [filterOptions, setFilterOptions] = useState(initialFilterOptions);
  const filteredNewUsers = useFiltered(newUsers, filterOptions);
  const [selectableNewUsers, setSelectableNewUsers] =
    useSelectable(filteredNewUsers);
  console.log("filteredNewUsers", filteredNewUsers);
  console.log("selectableNewUsers", selectableNewUsers);

  const itemsListHeader = [
    "First Name",
    "Last Name",
    "Email",
    "Projects",
    "Active",
  ];
  const newUserFields = ["firstName", "lastName", "email"];
  const itemsFieldWidth = [3, 3, 20, 20, 30, 11, 10];

  const onToggleNewUser = (index) => {
    setSelectableNewUsers(selectableNewUsers.toggled(index));
  };

  const onToggleFilterOption = (
    toggleFilterCategory,
    toggleFilterCategoryValue,
  ) => {
    setFilterOptions(
      filterOptions.toggled(toggleFilterCategory, toggleFilterCategoryValue),
    );
  };

  return (
    <>
      <Header />
      <div className="newUsers">
        <h2>Cr ews</h2>
        <div className="actions">
          {selectableNewUsers.some && (
            <AllowedTo resource="crew" action="update">
              <Link>Add Crew</Link>
              <Link>Add to project</Link>
              <Link>Activate user</Link>
            </AllowedTo>
          )}
        </div>
        <ItemListWithFilter
          items={selectableNewUsers}
          itemFields={newUserFields}
          itemsFieldWidth={itemsFieldWidth}
          itemsListHeader={itemsListHeader}
          onToggleItem={onToggleNewUser}
          onToggleFilterOption={onToggleFilterOption}
          filterOptions={filterOptions}
        />
      </div>
    </>
  );
}
