import { getCurrentUser } from "@/utils/auth-helpers";
import DashboardContent from "./dashboard-content";
import { Suspense } from "react";
import DashboardNotice from "@/components/dashboard/DashboardNotice";

const DashboardPage = async () => {
  const user = await getCurrentUser();

  return (
    <>
      <Suspense fallback={null}>
        <DashboardNotice />
      </Suspense>

      <DashboardContent user={user} />
    </>
  );
};

export default DashboardPage;
