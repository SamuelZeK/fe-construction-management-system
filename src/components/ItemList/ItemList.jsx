function ItemList({
  items,
  itemsListHeader,
  itemsFieldWidth,
  filterOptions,
  selectedItems,
  onToggle,
  itemsListSidebar,
}) {
  return (
    <div className="item-list">
      <div className="item-list-container">
        <div className="item-list-header">
          <input
            className="checkbox"
            type="checkbox"
            checked={selectedItems.all}
            width-percentage={`${itemsFieldWidth[0]}%`}
            onChange={() => onToggle()}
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
              <input
                className="checkbox"
                type="checkbox"
                checked={item.checked}
                width-percentage={`${itemsFieldWidth[0]}%`}
                onChange={() => onToggle(index)}
              />
              <span width-percentage={`${itemsFieldWidth[1]}%`}>
                {index + 1}
              </span>
              {Object.keys(item).map((field, fieldIndex) => (
                <span width-percentage={`${itemsFieldWidth[fieldIndex + 2]}%`}>
                  {item[field]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="item-list-sidebar">{itemsListSidebar}</div>
    </div>
  );
}

export default ItemList;
