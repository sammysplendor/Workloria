-- CreateEnum
CREATE TYPE "AccountType" AS ENUM ('JOB_SEEKER', 'EMPLOYER');

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "accountType" "AccountType";
