import { getCurrentUser } from "@/utils/auth-helpers";
import { redirect } from "next/navigation";

type UserRole = "jobSeeker" | "employer" | "admin";

export const requireRole = async (allowedRoles: UserRole[]) => {
  const user = await getCurrentUser();

  if (!allowedRoles.includes(user.role as UserRole)) {
    redirect("/unauthorized");
  }

  return user;
};
