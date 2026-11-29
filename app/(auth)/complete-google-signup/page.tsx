import { completeGoogleSignup } from "@/app/actions/complete-google-signup";
import CompleteGoogleSignupSelector from "@/components/auth/complete-google-signup-selector";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const CompleteGoogleSignupContent = async () => {
  // Retrieve the authenticated user's session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // If nobody is authenticated, redirect to sign in
  if (!session) {
    redirect("/sign-in");
  }

  const userId = session.user.id;

  // Retrieve the user's actual account type from database
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      accountType: true,
    },
  });

  if (!user) {
    redirect("/sign-in");
  }

  // Existing users don't need onboarding again
  if (user.accountType) {
    redirect("/dashboard");
  }

  // New users must select an account type
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <div>
          <h1 className="text-2xl font-semibold">
            Complete Your Workloria Account
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Choose the type of account you want to create.
          </p>
        </div>

        <CompleteGoogleSignupSelector action={completeGoogleSignup} />
      </div>
    </main>
  );
};

export default function CompleteGoogleSignupPage() {
  return (
    <Suspense fallback={<p>Loading account setup...</p>}>
      <CompleteGoogleSignupContent />
    </Suspense>
  );
}
