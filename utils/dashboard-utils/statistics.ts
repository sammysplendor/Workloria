import { dashboardStats } from "@/app/actions/dashboard";
import { CheckCircle, Clock, FileText, BriefcaseBusiness } from "lucide-react";

export const getStats = async () => {
  const {
    totalApplications,
    pendingApplications,
    shortlistedApplications,
    totalJobs,
  } = await dashboardStats();

  return [
    {
      title: "My Applications",
      value: totalApplications,
      description: "Applications submitted",
      icon: FileText,
    },
    {
      title: "Pending",
      value: pendingApplications,
      description: "Awaiting review",
      icon: Clock,
    },
    {
      title: "Shortlisted",
      value: shortlistedApplications,
      description: "Applications shortlisted",
      icon: CheckCircle,
    },
    {
      title: "Total Jobs",
      value: totalJobs,
      description: "Total jobs you have published",
      icon: BriefcaseBusiness,
    },
  ];
};
