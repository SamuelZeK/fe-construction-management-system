import { camelCaseToSentence, toKebabCase } from "../../utils/stringHelper";
import "./FilterOptions.css";
import checked from "../../assets/fluent--checkbox-checked-16-regular.svg";
import unchecked from "../../assets/fluent--checkbox-unchecked-16-regular.svg";
import Checked from "../../assets/fluent--checkbox-checked-16-regular.svg?react";
import Unchecked from "../../assets/fluent--checkbox-unchecked-16-regular.svg?react";
function FilterOptions({ filterOptions, onToggleFilterOption }) {
  return (
    <div className="filter-options-container">
      <h3 className="filter-options-header">Filter by</h3>
      <div className="filter-options-item">
        <div className="title clickable" onClick={() => onToggleFilterOption()}>
          ALL{" "}
          {/* <img
            className="checkbox"
            src={filterOptions.all ? checked : unchecked}
            onClick={(e) => {
              onToggleFilterOption();
            }}
          /> */}
          {filterOptions.all ? (
            <Checked className="checkbox" />
          ) : (
            <Unchecked className="checkbox" />
          )}
        </div>
      </div>

      {Object.keys(filterOptions).map((filterCategory) => (
        <div className="filter-options-item" key={toKebabCase(filterCategory)}>
          <div className="title">{filterCategory.toUpperCase()}</div>
          {Object.keys(filterOptions[filterCategory].values).map(
            (filterCategoryValue) => (
              <div
                className="filter-options-subitem clickable"
                key={
                  toKebabCase(filterCategory) +
                  "-" +
                  toKebabCase(filterCategoryValue.toString())
                }
                onClick={() =>
                  onToggleFilterOption(filterCategory, filterCategoryValue)
                }
              >
                {camelCaseToSentence(
                  filterOptions[filterCategory].values[filterCategoryValue]
                    .name,
                )}

                {filterOptions[filterCategory].values[filterCategoryValue]
                  .value ? (
                  <Checked className="checkbox" />
                ) : (
                  <Unchecked className="checkbox" />
                )}
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

export default FilterOptions;
