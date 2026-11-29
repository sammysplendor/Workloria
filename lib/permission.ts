import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  // Permissions available for created roles
  job: ["create", "read", "update", "delete", "publish", "close"],
  application: ["create", "read", "update", "withdraw", "review"],
} as const;

export const ac = createAccessControl(statement);

export const jobSeeker = ac.newRole({
  job: ["read"],
  application: ["create", "read", "withdraw"],
});

export const employer = ac.newRole({
  job: ["create", "read", "update", "delete", "publish", "close"],
  application: ["read", "review"],
});

export const admin = ac.newRole({
  job: ["create", "read", "update", "delete", "publish", "close"],
  application: ["create", "read", "review", "withdraw", "update"],
  ...adminAc.statements,
});
