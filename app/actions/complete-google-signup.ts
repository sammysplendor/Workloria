"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

type AccountType = "JOB_SEEKER" | "EMPLOYER";

export const completeGoogleSignup = async (accountType: string) => {
  // Validate account type
  if (accountType !== "JOB_SEEKER" && accountType !== "EMPLOYER") {
    throw new Error("Invalid account type");
  }

  const selectedAccountType = accountType as AccountType;

  // Verify the user's session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  // Determine the corresponding permission role
  const role = selectedAccountType === "EMPLOYER" ? "employer" : "jobSeeker";

  // Assign accountType and role only if accountType is still null
  await prisma.user.updateMany({
    where: {
      id: session.user.id,
      accountType: null,
    },
    data: {
      accountType: selectedAccountType,
      role,
    },
  });

  // Verify that account setup is complete
  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      accountType: true,
    },
  });

  if (!user?.accountType) {
    throw new Error("Account setup could not be completed.");
  }

  redirect("/dashboard");
};
