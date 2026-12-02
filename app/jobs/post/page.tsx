import { getCurrentUser } from "@/utils/auth-helpers";
import { redirect } from "next/navigation";
import PostJobForm from "@/components/jobs/post-job-form";
import { Suspense } from "react";

const JobPostContent = async () => {
  const user = await getCurrentUser();

  if (user.role !== "employer") {
    redirect("/dashboard?notice=employer-only");
  }

  return <PostJobForm />;
};

const JobPostPage = async () => {
  return (
    <Suspense
      fallback={
        <p className="text-center text-2xl mt-12">
          Loading job posting form...
        </p>
      }
    >
      <JobPostContent />
    </Suspense>
  );
};

export default JobPostPage;
