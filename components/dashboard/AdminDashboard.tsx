import { getCurrentUser } from "@/utils/auth-helpers";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Users,
  BriefcaseBusiness,
  Search,
  UserRound,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAdminStats } from "@/utils/dashboard-utils/statistics";
import { adminDashboardStats } from "@/app/actions/dashboard";

// Format dates for display
const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

const AdminDashboard = async () => {
  // Get the currently authenticated user
  const user = await getCurrentUser();

  // Ensure only administrators can access this dashboard
  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  // Dashboard statistics
  const stats = await getAdminStats();
  const { recentUsers, recentJobs } = await adminDashboardStats();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Dashboard Header */}
      <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>

          <p className="mt-1 text-sm text-slate-600">
            Welcome back, {user.name || "Admin"}. Here is an overview of
            Workloria.
          </p>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">{stat.title}</p>

                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <Icon className="size-4" />
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-semibold">
                  {stat.value.toLocaleString()}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Recent Users */}
      <section className="mt-8">
        <Card className="rounded-2xl shadow-sm">
          <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Recent Users</h2>

              <p className="mt-1 text-sm text-slate-500">
                View the latest users who joined Workloria.
              </p>
            </div>

            <Link
              href="/admin/users"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              View all
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </div>

          <CardContent className="px-5 pb-5 pt-4">
            {recentUsers.length > 0 ? (
              <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Account Type</TableHead>
                      <TableHead>Date Joined</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {recentUsers.map((registeredUser) => (
                      <TableRow key={registeredUser.id}>
                        <TableCell className="font-medium">
                          {registeredUser.name || "Unnamed User"}
                        </TableCell>

                        <TableCell className="whitespace-nowrap">
                          {registeredUser.email}
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              registeredUser.accountType === "EMPLOYER"
                                ? "bg-blue-50 text-blue-700 hover:bg-blue-50"
                                : registeredUser.accountType === "JOB_SEEKER"
                                  ? "bg-green-50 text-green-700 hover:bg-green-50"
                                  : "bg-slate-100 text-slate-600"
                            }
                          >
                            {registeredUser.accountType === "EMPLOYER"
                              ? "Employer"
                              : registeredUser.accountType === "JOB_SEEKER"
                                ? "Job Seeker"
                                : "Not configured"}
                          </Badge>
                        </TableCell>

                        <TableCell className="whitespace-nowrap text-slate-600">
                          {formatDate(registeredUser.createdAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="py-10 text-center">
                <Users className="mx-auto size-8 text-slate-400" />

                <p className="mt-3 text-sm font-medium">No users yet</p>

                <p className="mt-1 text-sm text-slate-500">
                  Registered users will appear here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Recent Job Listings */}
      <section className="mt-6">
        <Card className="rounded-2xl shadow-sm">
          <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Recent Job Listings</h2>

              <p className="mt-1 text-sm text-slate-500">
                Monitor recently posted jobs across Workloria.
              </p>
            </div>

            <Link
              href="/admin/jobs"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              View all
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </div>

          <CardContent className="px-5 pb-5 pt-4">
            {recentJobs.length > 0 ? (
              <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Job</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Posted By</TableHead>
                      <TableHead>Date Posted</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {recentJobs.map((job) => (
                      <TableRow key={job.id}>
                        <TableCell className="font-medium">
                          {job.title}
                        </TableCell>

                        <TableCell>{job.company}</TableCell>

                        <TableCell>{job.postedBy.name || "Unknown"}</TableCell>

                        <TableCell className="whitespace-nowrap text-slate-600">
                          {formatDate(job.postedAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="py-10 text-center">
                <BriefcaseBusiness className="mx-auto size-8 text-slate-400" />

                <p className="mt-3 text-sm font-medium">No job listings yet</p>

                <p className="mt-1 text-sm text-slate-500">
                  Job postings will appear here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Quick Actions */}
      <section className="mt-8">
        <h2 className="mb-4 text-base font-semibold">Quick Actions</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Manage Users */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex flex-col items-start p-5">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <UserRound className="size-5" />
              </div>

              <h3 className="mt-4 font-semibold">Manage Users</h3>

              <p className="mt-1 text-sm text-slate-500">
                View and manage registered Workloria users.
              </p>

              <Link
                href="/admin/users"
                className="mt-5 inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                View Users
                <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </CardContent>
          </Card>

          {/* Manage Job Listings */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex flex-col items-start p-5">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <Search className="size-5" />
              </div>

              <h3 className="mt-4 font-semibold">Manage Job Listings</h3>

              <p className="mt-1 text-sm text-slate-500">
                Review and manage job postings across the platform.
              </p>

              <Link
                href="/admin/jobs"
                className="mt-5 inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Manage Jobs
                <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
