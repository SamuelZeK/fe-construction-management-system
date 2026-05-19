import ItemList from "../ItemList/ItemList.jsx";
import FilterOptions from "../FilterOptions/FilterOptions.jsx";
import "./ItemListWithFilter.css";
import { useWindowSize } from "../../hooks/useWindowSize.js";
import { useState, useEffect } from "react";

function ItemListWithFilter({
  items,
  itemsListHeader,
  itemsFieldWidth,
  onToggleItem,
  filterOptions,
  onToggleFilterOption,
}) {
  const windowSize = useWindowSize();
  const [showButton, setShowButton] = useState(false);
  useEffect(() => {
    if (windowSize.width >= 1250) {
      setShowButton(false);
    } else {
    }
  }, [windowSize]);
  return (
    <div className="item-list-with-filter">
      {showButton ? (
        <div className="slide-button">&gt;</div>
      ) : (
        <div className="filter">
          <FilterOptions
            onToggleFilterOption={onToggleFilterOption}
            filterOptions={filterOptions}
          />
        </div>
      )}
      <div className="item-list">
        <ItemList
          items={items}
          itemsListHeader={itemsListHeader}
          itemsFieldWidth={itemsFieldWidth}
          filterOptions={filterOptions}
          onToggleItem={onToggleItem}
        />
      </div>
    </div>
  );
}

export default ItemListWithFilter;
