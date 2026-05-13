import checked from "../../assets/checked.png";
import unChecked from "../../assets/unchecked.png";

function ItemList({
  items,
  itemsListHeader,
  itemsFieldWidth,
  filterOptions,
  selectedItems,
}) {
  return (
    <div className="item-list">
      <div className="item-list-container">
        <div className="item-list-header">
          <img
            className="checkbox"
            src={selectedItems.all ? checked : unChecked}
            width-percentage={`${itemsFieldWidth[0]}%`}
          />
          {itemsListHeader.map((header, index) => (
            <>
              <span width-percentage={`${itemsFieldWidth[index + 2]}%`}>
                {header}
              </span>
            </>
          ))}
        </div>
        <div className="item-list-contents">
          {items.map((item, index) => (
            <div className="item-list-member">
              <img
                className="checkbox"
                src={selectedItems[index] ? checked : unChecked}
                width-percentage={`${itemsFieldWidth[0]}%`}
              />
              <span width-percentage={`${itemsFieldWidth[1]}%`}>{index}</span>
              {Object.keys(item).map((field, fieldIndex) => (
                <span width-percentage={`${itemsFieldWidth[fieldIndex + 2]}%`}>
                  {item[field]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="item-list-sidebar">{itemListSidebar}</div>
    </div>
  );
}

export default ItemList;
