"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

type AccountType = "JOB_SEEKER" | "EMPLOYER";
type CompleteGoogleSignupAction = (accountType: string) => Promise<never>;

const CompleteGoogleSignupSelector = ({
  action,
}: {
  action: CompleteGoogleSignupAction;
}) => {
  const [selectedAccountType, setSelectedAccountType] =
    useState<AccountType>("JOB_SEEKER");

  return (
    <form action={action.bind(null, selectedAccountType)} className="space-y-4">
      <div
        className="flex flex-col gap-3"
        role="radiogroup"
        aria-label="Account type"
      >
        {(
          [
            ["JOB_SEEKER", "Continue as Job Seeker"],
            ["EMPLOYER", "Continue as Employer"],
          ] as const
        ).map(([accountType, label]) => (
          <label
            key={accountType}
            className={`flex w-full cursor-pointer items-center justify-center rounded-lg border px-3 py-3 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-ring ${
              selectedAccountType === accountType
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-border bg-background hover:bg-muted"
            }`}
          >
            <input
              type="radio"
              name="accountType"
              value={accountType}
              checked={selectedAccountType === accountType}
              onChange={() => setSelectedAccountType(accountType)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>

      <Button
        type="submit"
        className="w-full border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 mt-2"
      >
        Create Your Account
      </Button>
    </form>
  );
};

export default CompleteGoogleSignupSelector;
