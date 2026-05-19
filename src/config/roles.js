// const ROLES = {
//   superadmin: {
//     admins: {
//       view: true,
//       demote: true,
//     },
//     users: {
//       create: true,
//       promoteToAdmin: true,
//       view: true,
//       suspend: (user, subjUser) => {
//         return subjUser.roles.every(
//           (role) => "superadmin"==role,
//         );
//       },
//       inviteToProject: (user, subjUser) => {
//         return subjUser.roles.every(
//           (role) => !["admin", "superadmin"].includes(role),
//         );
//       },
//     },
//     projects: {
//       view: true,
//       create: true,
//       update: true,
//     },
//     contractors: {
//       view: true,
//       remove: true,
//       add: true,
//     },
//     crews: {
//       view: true,
//       remove: true,
//       add: true,
//     },
//     instructions: {
//       view: true,
//       create: true,
//     },
//     platform: {
//       access: true,
//     },
//   },
//   admin: {
//     users: {
//       create: true,
//       view: true,
//       suspend: (user, subjUser) => {
//         return subjUser.roles.every(
//           (role) => !["admin", "superadmin"].includes(role),
//         );
//       },
//       inviteToProject: (user, subjUser) => {
//         return subjUser.roles.every(
//           (role) => !["admin", "superadmin"].includes(role),
//         );
//       },
//     },
//     projects: {
//       view: true,
//       create: true,
//       update: true,
//     },
//     contractors: {
//       view: true,
//       remove: true,
//       add: true,
//     },
//     crews: {
//       view: true,
//       remove: true,
//       add: true,
//     },
//     instructions: {
//       view: true,
//       create: true,
//     },
//     platform: {
//       access: true,
//     },
//   },
//   contractor: {
//     users: {
//       view: (user, subjUser) =>
//         subjUser.id === user.id || subjUser.roles.includes("crew"),
//     },
//     projects: {
//       view: (user, project) => {
//         return project.email == user.email;
//       },
//     },
//     crews: {
//       view: true,
//       remove: (user, subjUser) =>
//         user.projects.some((project) => subjUser.memberOf(project)),
//     },
//     instructions: {
//       view: (user, [instruction, project]) =>
//         user.id == project.contractor || instruction.audience.includes(user.id),
//       create: (user, [instruction, project]) => user.id == project.contractor,
//     },
//     platform: {
//       access: true,
//     },
//   },
//   crew: {
//     instructions: {
//       view: (user, instruction) => instruction.audience.includes(user.id),
//     },
//     platform: {
//       access: true,
//     },
//   },
// };

const ROLES = {
  superadmin: {
    admins: {
      view: true,
      create: true,
      demote: true,
    },
    users: {
      create: true,
      promoteToAdmin: true,
      view: true,
    },
    projects: {
      view: true,
      create: true,
      update: true,
    },
    contractors: {
      view: true,
      remove: true,
      add: true,
    },
    crews: {
      view: true,
      remove: true,
      add: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  admin: {
    users: {
      create: true,
      view: true,
    },
    projects: {
      view: true,
      create: true,
      update: true,
    },
    contractors: {
      view: true,
      remove: true,
      add: true,
    },
    crews: {
      view: true,
      remove: true,
      add: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  contractor: {
    projects: {
      view: true,
    },
    crews: {
      view: true,
      remove: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  crew: {
    instructions: {
      view: true,
    },
    platform: {
      access: true,
    },
  },
};

export default ROLES;
