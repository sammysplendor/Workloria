import { adminDashboardStats, dashboardStats } from "@/app/actions/dashboard";
import {
  CheckCircle,
  Clock,
  FileText,
  BriefcaseBusiness,
  FileX,
  Building2,
  Users,
} from "lucide-react";

export const getEmployerStats = async () => {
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
      description: "Applications recieved",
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

export const getJobSeekerStats = async () => {
  const {
    totalJobSeekerApplication,
    jobSeekerPendingApplications,
    jobSeekerShortlistedApplications,
    jobSeekerDeniedApplications,
  } = await dashboardStats();

  return [
    {
      title: "My Applications",
      value: totalJobSeekerApplication,
      description: "Total applications submitted",
      icon: FileText,
    },
    {
      title: "Pending",
      value: jobSeekerPendingApplications,
      description: "Applications awaiting review",
      icon: Clock,
    },
    {
      title: "Shortlisted",
      value: jobSeekerShortlistedApplications,
      description: "Applications shortlisted",
      icon: CheckCircle,
    },
    {
      title: "Denied",
      value: jobSeekerDeniedApplications,
      description: "Applications denied",
      icon: FileX,
    },
  ];
};

export const getAdminStats = async () => {
  const { totalUsers, totalEmployers, totalJobs, totalApplications } =
    await adminDashboardStats();

  return [
    {
      title: "Total Users",
      value: totalUsers,
      description: "Registered users",
      icon: Users,
    },
    {
      title: "Employers",
      value: totalEmployers,
      description: "Registered employers",
      icon: Building2,
    },
    {
      title: "Total Jobs",
      value: totalJobs,
      description: "Jobs posted on Workloria",
      icon: BriefcaseBusiness,
    },
    {
      title: "Applications",
      value: totalApplications,
      description: "Total applications submitted",
      icon: FileText,
    },
  ];
};
