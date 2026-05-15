import { useState } from "react";
import ItemList from "../../components/ItemList/ItemList.jsx";
import useAuth from "../../hooks/useAuth.js";
import useCrews from "../../hooks/useCrews.js";
import selectedOf from "../../utils/objectHelper.js";
import useFiltered from "../../hooks/useFiltered.js";
import initialFilterOptions from "../../config/filter/crewFilters.js";

function Crews(options = {}) {
  const user = useAuth();
  const [crews, error] = useCrews(options);
  const [filterOptions, setFilterOptions] = useState(initialFilterOptions);
  const [filteredCrews, setFilteredCrews] = useFiltered(crews, filterOptions);
  const [selectedCrews, setSelectedCrews] = selectedOf(filteredCrews);
  // console.log("crews", crews)

  const [itemsListHeader, setItemsListHeader] = useState([]);
  const [itemsFieldWidth, setItemsFieldWidth] = useState([]);
  console.log("selectedItems", selectedItems, selectedItems.all());
  const onToggle = (index) => {
    setSelectedItems(...selectedItems.toggled(index));
  };

  console.log("crews at Crews", crews);
  return (
    <div className="crews">
      <h2>Crews</h2>
      <div className="actions">
        <button>Add Crew</button>
      </div>
      <ItemList
        items={selectedCrews}
        itemsFieldWidth={itemsFieldWidth}
        itemsListHeader={itemsListHeader}
        filterOptions={filterOptions}
        // selectedItems={selectedItems}
      />
    </div>
  );
}

export default Crews;
