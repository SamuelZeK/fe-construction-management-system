import { camelCaseToSentence } from "../../utils/stringHelper";
function FilterOptions({ filterOptions }) {
  return (
    <div className="filter-options-container">
      <h3 className="filter-options-header">{title}</h3>
      <div className="filter-options-item">
        <input
          className="checkbox"
          type="checkbox"
          value="All"
          checked={filterOptions.all}
        />
      </div>
      <div className="filter-options-item">Filter by</div>

      {Object.keys(filterOptions).map((option) => (
        <>
          <div className="filter-options-item">
            <input
              className="checkbox"
              type="checkbox"
              value={camelCaseToSentence(option.name)}
              checked={filterOptions[option]}
            />
          </div>
        </>
      ))}
    </div>
  );
}

export default FilterOptions;
