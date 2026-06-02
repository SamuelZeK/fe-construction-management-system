import Checked from "../../assets/fluent--checkbox-checked-16-regular.svg?react";
import Unchecked from "../../assets/fluent--checkbox-unchecked-16-regular.svg?react";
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
      Items
      <div className="item-list-container">
        <div className="item-list-header">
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
