import ItemList from "../ItemList/ItemList.jsx";
import FilterOptions from "../FilterOptions/FilterOptions.jsx";
import AppShell from "../AppShell/AppShell.jsx";
import "./ItemListWithFilter.css";
import useWindowSize from "../../hooks/useWindowSize.js";
import { useState, useEffect } from "react";

function ItemListWithFilter({
  items,
  itemsListHeader,
  itemFields,
  itemsFieldWidth,
  onToggleItem,
  filterOptions,
  onToggleFilterOption,
}) {
  // return (
  //   <AppShell
  //     sidebar={
  //       <FilterOptions
  //         onToggleFilterOption={onToggleFilterOption}
  //         filterOptions={filterOptions}
  //       />
  //     }
  //     mainContent={
  //       <ItemList
  //         items={items}
  //         itemsListHeader={itemsListHeader}
  //         itemFields={itemFields}
  //         itemsFieldWidth={itemsFieldWidth}
  //         filterOptions={filterOptions}
  //         onToggleItem={onToggleItem}
  //       />
  //     }
  //   />
  // );
  const windowSize = useWindowSize();
  const [showButton, setShowButton] = useState(false);
  useEffect(() => {
    if (windowSize.width >= 1250) {
      setShowButton(false);
    } else {
      setShowButton(true);
    }
  }, [windowSize]);
  return (
    <div className="item-list-with-filter">
      {showButton ? (
        <div
          className="open-drawer-button"
          onClick={() => setShowButton(false)}
        >
          &gt;
        </div>
      ) : (
        <div className="filter">
          <FilterOptions
            onToggleFilterOption={onToggleFilterOption}
            filterOptions={filterOptions}
          />
          {windowSize.width < 1250 && (
            <div
              className="close-drawer-button"
              onClick={() => setShowButton(true)}
            >
              &lt;
            </div>
          )}
        </div>
      )}
      <div className="item-list">
        <ItemList
          items={items}
          itemsListHeader={itemsListHeader}
          itemFields={itemFields}
          itemsFieldWidth={itemsFieldWidth}
          filterOptions={filterOptions}
          onToggleItem={onToggleItem}
        />
      </div>
    </div>
  );
}

export default ItemListWithFilter;
