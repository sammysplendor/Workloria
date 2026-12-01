"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
// import { connection } from "next/server";

export const dashboardStats = async () => {
  // await connection();

  // Get the loged-in user
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Protect the dashboard
  if (!session) {
    redirect("/sign-in");
  }

  const userId = session.user.id;

  // Fetch dashboard statistics
  const [
    recentJobs,
    totalApplications,
    pendingApplications,
    shortlistedApplications,
    totalJobs,
    totalJobSeekerApplication,
    jobSeekerRecentApplications,
    jobSeekerPendingApplications,
    jobSeekerShortlistedApplications,
    jobSeekerDeniedApplications,
  ] = await Promise.all([
    prisma.job.findMany({
      where: {
        postedById: userId,
      },
      orderBy: {
        postedAt: "desc",
      },
      take: 5,
      include: {
        _count: {
          select: { applications: true },
        },
      },
    }),

    prisma.application.count({
      where: {
        job: { postedById: userId },
      },
    }),

    prisma.application.count({
      where: {
        job: { postedById: userId },
        status: "PENDING",
      },
    }),

    prisma.application.count({
      where: {
        job: { postedById: userId },
        status: "SHORTLISTED",
      },
    }),

    prisma.job.count({
      where: { postedById: userId },
    }),

    prisma.application.count({
      where: { userId: userId },
    }),

    prisma.application.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        appliedAt: "desc",
      },
      take: 10,
      include: {
        job: true,
      },
    }),

    prisma.application.count({
      where: { userId: userId, status: "PENDING" },
    }),

    prisma.application.count({
      where: { userId: userId, status: "SHORTLISTED" },
    }),

    prisma.application.count({
      where: { userId: userId, status: "DENIED" },
    }),
  ]);

  return {
    recentJobs,
    totalApplications,
    pendingApplications,
    shortlistedApplications,
    totalJobs,
    totalJobSeekerApplication,
    jobSeekerRecentApplications,
    jobSeekerPendingApplications,
    jobSeekerShortlistedApplications,
    jobSeekerDeniedApplications,
  };
};

export const adminDashboardStats = async () => {
  // Fetch dashboard information
  const [
    totalUsers,
    totalEmployers,
    totalJobs,
    totalApplications,
    recentUsers,
    recentJobs,
  ] = await Promise.all([
    prisma.user.count(),

    prisma.user.count({
      where: {
        role: "employer",
      },
    }),

    prisma.job.count(),

    prisma.application.count(),

    prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
      select: {
        id: true,
        name: true,
        email: true,
        accountType: true,
        createdAt: true,
      },
    }),

    prisma.job.findMany({
      orderBy: {
        postedAt: "desc",
      },
      take: 5,
      include: {
        postedBy: {
          select: {
            name: true,
          },
        },
      },
    }),
  ]);

  return {
    totalUsers,
    totalEmployers,
    totalJobs,
    totalApplications,
    recentUsers,
    recentJobs,
  };
};
