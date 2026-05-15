import { filterObjOf } from "../../utils/filterHelper.js";
const CrewFilter = filterObjOf({
  "is active": {
    check: (crew) => crew.active,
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
});

export default CrewFilter;
