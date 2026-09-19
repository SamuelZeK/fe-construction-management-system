import { useState, useEffect } from "react";
import initialFilterOptions from "../../config/filters/crewFilters.js";
import Header from "../../components/Header/Header.jsx";
import ItemListWithFilter from "../../components/ItemListWithFilter/ItemListWithFilter.jsx";
import AllowedTo from "../../components/AllowedTo.jsx";
import useStoreContext from "../../hooks/useStoreContext.js";
import useAuth from "../../hooks/useAuth.js";
import useLoadData from "../../hooks/useLoadData.js";
import useFiltered from "../../hooks/useFiltered.js";
import useSelectable from "../../hooks/useSelectable.js";
import "./Crews.css";
import ActionPopup from "../../components/ActionPopup/ActionPopup.jsx";
import { toTitleCase } from "../../utils/stringHelper.js";

function Crews(options = {}) {
  const { getCrews } = useStoreContext();
  const user = useAuth();
  const [crews, error] = useLoadData("crews", options);
  const { addCrewsToProject, activateUser, inactivateUser } = useStoreContext();
  const [filterOptions, setFilterOptions] = useState(initialFilterOptions);
  const filteredCrews = useFiltered(crews, filterOptions);
  const [selectableCrews, setSelectableCrews] = useSelectable(filteredCrews);
  const [showActionPopup, setShowActionPopup] = useState(false);
  const [currentActions, setCurrentActions] = useState([]);
  const [actionPopupArgument, setActionPopupArgument] = useState("");
  console.log("filteredCrews", filteredCrews);
  console.log("selectableCrews", selectableCrews);

  const itemsListHeader = [
    "First Name",
    "Last Name",
    "Email",
    "Projects",
    "Active",
  ];
  const crewFields = ["firstName", "lastName", "email", "projects", "active"];
  const itemsFieldWidth = [3, 3, 20, 20, 30, 11, 10];
  const actions = {
    addToProject: [{ name: "Add to Project", action: addCrewsToProject }],
    activateInactivate: [
      { name: "Activate", action: activateUser },
      { name: "Inactivate", action: inactivateUser },
    ],
  };

  const doShowActionPopup = (currentActions, argument) => {
    setCurrentActions(currentActions);
    setActionPopupArgument(argument);
    setShowActionPopup(true);
  };

  const closeActionPopup = () => setShowActionPopup(false);

  const onToggleCrew = (index) => {
    setSelectableCrews(selectableCrews.toggled(index));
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
      console.log("here are the crews", await getCrews());
      return () => {};
    };
    func();
  });

  return (
    <>
      <Header />
      <div className="crews">
        <h2>Cr ews{true && <div>hi</div>}</h2>
        <div className="actions">
          {selectableCrews &&
            selectableCrews.length > 0 &&
            selectableCrews.any && (
              <AllowedTo resource="crews" action="add">
                <button>Add Crew</button>
                <button
                  onClick={() =>
                    doShowActionPopup(actions.addToProject, "projects")
                  }
                >
                  Add to project
                </button>
                <button
                  onClick={() => doShowActionPopup(actions.activateInactivate)}
                >
                  Activate user
                </button>
              </AllowedTo>
            )}
        </div>
        {showActionPopup && (
          <ActionPopup
            items={selectableCrews.filter((crew) => crew.checked)}
            getItemName={(crew) => {
              console.log("Here is a crew", crew);
              return (
                toTitleCase(crew.firstName) + " " + toTitleCase(crew.lastName)
              );
            }}
            argument={actionPopupArgument}
            actions={currentActions}
            closeActionPopup={closeActionPopup}
          />
        )}
        <ItemListWithFilter
          items={selectableCrews}
          itemFields={crewFields}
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
