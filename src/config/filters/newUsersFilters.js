import { filterObjOf } from "../../utils/filterHelper.js";
const NewUserFilter = filterObjOf({
  role: {
    check: (user) => user.role,
    values: {
      admin: {
        name: "admin",
        value: true,
      },
      contractor: {
        name: "contractor",
        value: true,
      },
      crew: {
        name: "crew",
        value: true,
      },
    },
  },
});

export default NewUserFilter;
