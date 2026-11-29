import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";
import { ac, admin, employer, jobSeeker } from "./permission";

export const authClient = createAuthClient({
  baseURL: process.env.BETTER_AUTH_URL,

  plugins: [
    adminClient({
      ac,
      roles: {
        jobSeeker,
        employer,
        admin,
      },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
