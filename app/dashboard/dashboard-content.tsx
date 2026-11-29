import AdminDashboard from "@/components/dashboard/AdminDashboard";
import EmployerDashboard from "@/components/dashboard/EmployerDashboard";
import JobSeekerDashboard from "@/components/dashboard/JobSeekerDashboard";
import { Button } from "@/components/ui/button";
import type { Session } from "@/lib/auth";
import Link from "next/link";

type DashboardContentProps = {
  user: Session["user"];
};

const DashboardContent = ({ user }: DashboardContentProps) => {
  switch (user.role) {
    case "employer":
      return <EmployerDashboard user={user} />;

    case "jobSeeker":
      return <JobSeekerDashboard />;

    case "admin":
      return <AdminDashboard />;

    default:
      return (
        <div className="h-screen flex flex-col justify-center items-center p-8">
          <h1>Your account has not been configured yet.</h1>

          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Complete your account setup to access your Workloria dashboard.
          </p>

          <Link href="/onboarding" className="mt-6">
            <Button>Complete Account Setup</Button>
          </Link>
        </div>
      );
  }
};

export default DashboardContent;
