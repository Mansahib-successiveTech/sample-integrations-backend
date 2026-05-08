module.exports = () => ({
  "multi-tenancy": {
    enabled: true,
    config: {
      roles: [
        {
          name: "Org User",
          permissions: [
            { single: "about",             actions: ["create", "read", "update", "delete", "publish"] }, //  single type
            { single: "global",           actions: ["create", "read", "update", "delete", "publish"] }, //  single type
            {single :"homepage",           actions: ["create", "read", "update", "delete", "publish"] }, //  single type
            { collection: "article",       actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "author",        actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "category",      actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "header-footer", actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "image-slider",  actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "order",         actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "product",       actions: ["create", "read", "update", "delete", "publish"] },
            { collection: "restaurant",    actions: ["create", "read", "update", "delete", "publish"] },
          ],
          // media permissions
          media: ["read", "create", "update", "download", "copyLink"],
                   admin: [
  
    "roles.read",     // view roles (not edit)
  ],
        },
  //       {
  //         name: "Org Admin",
  //         permissions: [
  //           { single: "about",             actions: ["create", "read", "update", "delete", "publish"] }, //  single type
  //           { single: "global",           actions: ["create", "read", "update", "delete", "publish"] }, //  single type
  //           {single :"homepage",           actions: ["create", "read", "update", "delete", "publish"] }, //  single type
  //           { collection: "article",       actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "author",        actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "category",      actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "header-footer", actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "image-slider",  actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "order",         actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "product",       actions: ["create", "read", "update", "delete", "publish"] },
  //           { collection: "restaurant",    actions: ["create", "read", "update", "delete", "publish"] },
  //         ],
  //         // full media access for admin
  //         media: ["read", "create", "update", "download", "copyLink", "configure"],
  //          admin: [
  //   "users.create",   // invite users
  //   "users.read",     // list users
  //   "users.update",   // edit users
  //   "users.delete",   // remove users
  //   "roles.read",     // view roles (not edit)
  // ],
  //       },
      ],
    },
  },
});