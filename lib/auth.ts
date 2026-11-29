import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { sendVerificationEmail } from "./send/send-verification-email";
import { admin as adminPlugin } from "better-auth/plugins";
import { ac, admin, employer, jobSeeker } from "./permission";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  user: {
    additionalFields: {
      accountType: {
        type: ["JOB_SEEKER", "EMPLOYER"],
        required: false,
        input: true,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role =
            user.accountType === "EMPLOYER" ? "employer" : "jobSeeker";

          return {
            data: {
              ...user,
              role,
            },
          };
        },
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendVerificationEmail({
        to: user.email,
        verificationUrl: url,
        userName: user.name,
      });
    },
  },

  rateLimit: {
    enabled: true,
    window: 10, // time window in seconds
    max: 100, // max requests in the window
    customRules: {
      "/sign-in/email": {
        window: 10,
        max: 3,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },

  plugins: [
    adminPlugin({
      ac,
      roles: {
        jobSeeker,
        employer,
        admin,
      },
      adminRoles: ["admin"],
      defaultRole: "jobSeeker",
    }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
