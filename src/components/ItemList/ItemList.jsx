import Checked from "../../assets/checked.svg?react";
import Unchecked from "../../assets/unchecked.svg?react";
import "./ItemList.css";
import { toTitleCase } from "../../utils/stringHelper";
function ItemList({
  items,
  itemsListHeader,
  itemFields,
  itemsFieldWidth,
  onToggleItem,
}) {
  return (
    <div className="item-list">
      <div className="item-list-container">
        <div className="item-list-header">
          {items.all ? (
            <Checked
              className="checkbox"
              width-percentage={`${itemsFieldWidth[0]}%`}
              onClick={() => onToggleItem()}
            />
          ) : (
            <Unchecked
              className="checkbox"
              width-percentage={`${itemsFieldWidth[0]}%`}
              onClick={() => onToggleItem()}
            />
          )}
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
              {item.checked ? (
                <Checked
                  className="checkbox"
                  width-percentage={`${itemsFieldWidth[0]}%`}
                  onClick={() => onToggleItem(index)}
                />
              ) : (
                <Unchecked
                  className="checkbox"
                  width-percentage={`${itemsFieldWidth[0]}%`}
                  onClick={() => onToggleItem(index)}
                />
              )}
              <span width-percentage={`${itemsFieldWidth[1]}%`}>
                {index + 1}
              </span>

              {itemFields.map((field, fieldIndex) => (
                <span width-percentage={`${itemsFieldWidth[fieldIndex + 2]}%`}>
                  {console.log("item", item, item["projects"])}
                  {fieldIndex < 2
                    ? toTitleCase(item[field])
                    : fieldIndex == 2
                      ? item[field]
                      : fieldIndex == 3
                        ? item[field].length
                        : item[field]
                          ? "Yes"
                          : "No"}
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
