import { filterObjOf } from "../../utils/filterHelper.js";
const ContractorFilter = filterObjOf({
  "is active": {
    check: (contractor) => (contractor.active ? 1 : 0),
    values: {
      0: {
        name: "no",
        value: true,
      },
      1: {
        name: "yes",
        value: true,
      },
    },
  },
  "projects working on": {
    check: (contractor) => {
      const projectCount = contractor.projects.length;
      if (projectCount < 3) return projectCount;
      return 3;
    },
    values: {
      0: {
        name: "none",
        value: true,
      },
      1: {
        name: "one",
        value: true,
      },
      2: {
        name: "two",
        value: true,
      },
      3: {
        name: "more",
        value: true,
      },
    },
  },
});

export default ContractorFilter;
