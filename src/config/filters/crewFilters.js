import { filterObjOf } from "../../utils/filterHelper.js";
const CrewFilter = filterObjOf({
  "is active": {
    check: (crew) => (crew.active ? 1 : 0),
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
    check: (crew) => (crew.projects.length < 3 ? crew.projects.length : 3),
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

export default CrewFilter;
