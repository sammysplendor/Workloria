import { getCurrentUser } from "@/utils/auth-helpers";
import DashboardContent from "./dashboard-content";

const DashboardPage = async () => {
  const user = await getCurrentUser();

  return <DashboardContent user={user} />;
};

export default DashboardPage;
