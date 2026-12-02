"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const DashboardNotice = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const notice = searchParams.get("notice");

  useEffect(() => {
    if (notice === "employer-only") {
      toast.error("Access restricted", {
        description: "Only employer accounts can post jobs.",
      });
      router.replace("/dashboard");
    }
  }, [notice, router]);

  return null;
};

export default DashboardNotice;
