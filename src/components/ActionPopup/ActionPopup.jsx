import { useState } from "react";
import "./ActionPopup.css";
import useLoadData from "../../hooks/useLoadData";
import useCrews from "../../hooks/useCrews";
import { Dropdown, Option } from "../Dropdown/Dropdown";

function ActionPopup({
  items,
  getItemName,
  argument,
  actions,
  closeActionPopup,
}) {
  console.log("argument", argument);
  const [argumentItems, error] = useLoadData(argument);
  const [selectedArgument, setSelectedArgument] = useState(arguments[0]);
  console.log("argumentItems", argumentItems);
  console.log("selectedArgument", selectedArgument);
  const [selectedAction, setSelectedAction] = useState(actions[0]);
  const [showActions, setShowActions] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  return (
    <div className="action-popup">
      <div className="items">
        <>
          {items.map((item, itemIndex) => (
            <div className="item">{`${itemIndex + 1}. ${getItemName(item)}`}</div>
          ))}
        </>
      </div>
      <Dropdown>
        <Option>Hello</Option>
        <Option>Hi</Option>
        <Option>Howdie</Option>
      </Dropdown>
      {/* <div className="argument-containers">
        {!showArguments || arguments.length == 1 ? (
          <div
            className={`selected-argument ${arguments.length > 1 && "clickable"}`}
            onClick={() => setShowArguments(true)}
          >
            {selectedAction.name}
          </div>
        ) : (
          <div className="argument-items">
            {arguments.map((argument) => (
              <div
                className="argument"
                onClick={() => {
                  setShowArguments(false);
                  setSelectedArgument(argument);
                }}
              >
                {argument.name}
              </div>
            ))}
          </div>
        )}
      </div> */}
      <div className="action-container">
        {!showActions || actions.length == 1 ? (
          <div
            className={`selected-action ${actions.length > 1 && "clickable"}`}
            onClick={() => setShowActions(true)}
          >
            {selectedAction.name}
          </div>
        ) : (
          <div className="action-items">
            {actions.map((action) => (
              <div
                className="action"
                onClick={() => {
                  setShowActions(false);
                  setSelectedAction(action);
                }}
              >
                {action.name}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="commit-actions">
        <button className="cancel" onClick={closeActionPopup}>
          Cancel
        </button>
        <button
          className="submit"
          onClick={() => selectedAction.action(items, selectedArgument)}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default ActionPopup;
