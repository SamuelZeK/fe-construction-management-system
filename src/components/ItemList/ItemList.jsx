import Checked from "../../assets/fluent--checkbox-checked-16-regular.svg?react";
import Unchecked from "../../assets/fluent--checkbox-unchecked-16-regular.svg?react";
import "./ItemList.css";
function ItemList({ items, itemsListHeader, itemsFieldWidth, onToggleItem }) {
  return (
    <div className="item-list">
      Items
      <div className="item-list-container">
        <div className="item-list-header">
          {/* <input
            className="checkbox"
            type="checkbox"
            checked={items.all}
            width-percentage={`${itemsFieldWidth[0]}%`}
            onChange={() => onToggleItem()}
          /> */}
          <span
            width-percentage={`${itemsFieldWidth[0]}%`}
            onClick={() => onToggleItem()}
          >
            {items.all ? (
              <Checked className="checkbox" />
            ) : (
              <Unchecked className="checkbox" />
            )}
          </span>
          <span width-percentage={`${itemsFieldWidth[1]}%`}></span>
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
              {/* <input
                className="checkbox"
                type="checkbox"
                checked={item.checked}
                width-percentage={`${itemsFieldWidth[0]}%`}
                onChange={() => onToggleItem(index)}
              /> */}
              <span
                onClick={() => onToggleItem(index)}
                width-percentage={`${itemsFieldWidth[0]}%`}
              >
                {item.checked ? (
                  <Checked className="checkbox" />
                ) : (
                  <Unchecked className="checkbox" />
                )}
              </span>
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
    </div>
  );
}

export default ItemList;
