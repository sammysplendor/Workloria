"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type Role = "JOB_SEEKER" | "EMPLOYER";

type AccountTypeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectRole: (role: Role) => void;
  isLoading: boolean;
};

const AccountTypeDialog = ({
  open,
  onOpenChange,
  onSelectRole,
  isLoading,
}: AccountTypeDialogProps) => {
  const [selectedRole, setSelectedRole] = useState<Role>("JOB_SEEKER");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose your account type</DialogTitle>

          <DialogDescription>
            How would you like to use Workloria?
          </DialogDescription>
        </DialogHeader>

        <div
          className="flex flex-col gap-3"
          role="radiogroup"
          aria-label="Account type"
        >
          {(
            [
              ["JOB_SEEKER", "I am looking for a job"],
              ["EMPLOYER", "I am hiring"],
            ] as const
          ).map(([role, label]) => (
            <label
              key={role}
              className={`flex w-full cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-ring ${
                selectedRole === role
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-border bg-background hover:bg-muted"
              } ${isLoading ? "pointer-events-none opacity-50" : ""}`}
            >
              <input
                type="radio"
                name="accountType"
                value={role}
                checked={selectedRole === role}
                onChange={() => setSelectedRole(role)}
                disabled={isLoading}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>

        <Button
          className="w-full bg-blue-600 text-white hover:bg-blue-700"
          disabled={isLoading}
          onClick={() => onSelectRole(selectedRole)}
        >
          Create your account
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default AccountTypeDialog;
