import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Session } from "@/lib/auth";
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import EmployerDashboard from "@/components/dashboard/EmployerDashboard";
import JobSeekerDashboard from "@/components/dashboard/JobSeekerDashboard";

type DashboardContentProps = {
  user: Session["user"];
};

const DashboardContent = ({ user }: DashboardContentProps) => {
  // Admins don't need a job seeker/employer account type
  if (!user.accountType && user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-semibold">Complete Your Account Setup</h1>

        <p className="mt-3 max-w-md text-center text-sm text-muted-foreground">
          Complete your account setup to access your Workloria dashboard.
        </p>

        <Link href="/onboarding" className="mt-6">
          <Button>Complete Account Setup</Button>
        </Link>
      </div>
    );
  }

  // Display the appropriate dashboard based on permission role
  switch (user.role) {
    case "employer":
      return <EmployerDashboard user={user} />;

    case "jobSeeker":
      return <JobSeekerDashboard user={user} />;

    case "admin":
      return <AdminDashboard />;

    default:
      return (
        <div className="flex min-h-screen items-center justify-center">
          <p>Your account role is not recognised.</p>
        </div>
      );
  }
};

export default DashboardContent;
