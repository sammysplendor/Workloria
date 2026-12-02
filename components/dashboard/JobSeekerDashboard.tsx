import Link from "next/link";
import { ArrowUpRight, CalendarDays, Search } from "lucide-react";
import { Badge } from "../ui/badge";
import { getJobSeekerStats } from "@/utils/dashboard-utils/statistics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { dashboardStats } from "@/app/actions/dashboard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

type JobSeekerDashboardProps = {
  user: {
    name: string | null;
  };
};

const JobSeekerDashboard = async ({ user }: JobSeekerDashboardProps) => {
  const stats = await getJobSeekerStats();
  const { jobSeekerRecentApplications } = await dashboardStats();

  function formatEmploymentType(type: string): import("react").ReactNode {
    return type
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (character) => character.toUpperCase());
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 mt-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, {user.name}. Track your applications and discover new
            opportunities.
          </p>
        </div>

        <Link
          href="/jobs"
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Search className="mr-2 h-4 w-4" />
          Find Jobs
        </Link>
      </div>

      {/* Statistics */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="border-slate-200 shadow-sm">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="text-slate-500">{stat.title}</CardTitle>

                <div className="rounded-lg bg-blue-50 p-2">
                  <Icon className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>

              <CardContent>
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {stat.value}
                  </h2>
                  <CardDescription className="mt-1 text-xs">
                    {stat.description}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Recent Applications */}
      <section>
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base font-semibold">
                Recent Applications
              </CardTitle>
              <CardDescription className="mt-1">
                Keep track of the jobs you have recently applied for.
              </CardDescription>
            </div>

            <Link
              href="/jobs"
              className="hidden items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50 sm:flex"
            >
              View all
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Employment</TableHead>
                    <TableHead>Date Applied</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {jobSeekerRecentApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-slate-900">
                            {application.job.title}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                          <p className="mt-1 text-xs text-slate-500">
                            {application.job.company}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="secondary" className="font-normal">
                          {formatEmploymentType(application.job.type)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {application.appliedAt.toLocaleDateString()}
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="font-medium text-slate-700">
                          {application.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-4 flex justify-center sm:hidden">
              <Link
                href="/jobs"
                className="flex w-full items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
              >
                View all jobs
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-slate-900">
          Quick Actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-slate-200 shadow-sm transition-shadow hover:shadow-md">
            <CardContent className="flex items-center justify-between p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-50 p-2.5">
                  <Search className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <h3 className="font-medium text-slate-900">Find jobs</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore available opportunities and find your next career
                  </p>
                </div>
              </div>

              <Link
                href="/jobs"
                title="Post a new job"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-slate-100"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          {/* <Card className="border-slate-200 shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center justify-between p-5">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-blue-50 p-2.5">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
      
                      <div>
                        <h3 className="font-medium text-slate-900">
                          Explore opportunities
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          Discover jobs posted by other employers.
                        </p>
                      </div>
                    </div>
      
                    <Link
                      href="/jobs"
                      title="Explore opportunities"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-slate-100"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card> */}
        </div>
      </section>
    </div>
  );
};

export default JobSeekerDashboard;
