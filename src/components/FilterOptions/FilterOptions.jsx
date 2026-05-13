import checked from "../../assets/checked.png";
import unChecked from "../../assets/unchecked.png";
function FilterOptions({ filterOptions }) {
  return (
    <div className="filter-options-container">
      <h3 className="filter-options-header">{title}</h3>
      {Object.keys(filterOptions).map((option) => (
        <>
          <div className="filter-options-item">
            {option}{" "}
            {typeof filterOptions[option] == "boolean" && (
              <img
                className="checkbox"
                src={filterOptions[option] ? checked : unChecked}
              />
            )}
          </div>
          {Array.isArray(filterOptions[option]) &&
            Object.keys(filterOptions[option]).map((suboption) => (
              <div className="filter-options-subitem">
                {suboption}{" "}
                <img
                  className="checkbox"
                  src={filterOptions[option][suboption] ? checked : unChecked}
                />
              </div>
            ))}
        </>
      ))}
    </div>
  );
}

export default FilterOptions;
