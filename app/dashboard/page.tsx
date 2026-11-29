import { Suspense } from "react";
import { getCurrentUser } from "@/utils/auth-helpers";
import DashboardContent from "./dashboard-content";

const DashboardLoader = async () => {
  const user = await getCurrentUser();
  console.log("LOGGED-IN USER:", user);

  return <DashboardContent user={user} />;
};

const DashboardPage = () => {
  return (
    <Suspense fallback={<p>Loading your dashboard...</p>}>
      <DashboardLoader />
    </Suspense>
  );
};

export default DashboardPage;
