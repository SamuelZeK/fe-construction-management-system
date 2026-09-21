import { camelCaseToSentence, toKebabCase } from "../../utils/stringHelper";
import "./FilterOptions.css";
import Unchecked from "../../assets/unchecked.svg?react";
import Checked from "../../assets/checked.svg?react";

function FilterOptions({ filterOptions, onToggleFilterOption }) {
  console.log("hi from filter options");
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
