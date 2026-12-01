-- Courses are replaced by plain materi pages (Journal.content), and EcoKuji
-- moves to fixed ticket boxes with N/R/SR/SSR/UR tiers plus an MUR last-one prize.

-- Course-module missions can no longer progress; remove them before narrowing the enum.
DELETE FROM "DailyMission" WHERE "type" = 'COURSE_MODULE';

-- AlterEnum
BEGIN;
CREATE TYPE "MissionType_new" AS ENUM ('QUIZ_COMPLETE', 'GACHA_SPIN', 'COLLECTION_ADD');
ALTER TABLE "DailyMission" ALTER COLUMN "type" TYPE "MissionType_new" USING ("type"::text::"MissionType_new");
ALTER TYPE "MissionType" RENAME TO "MissionType_old";
ALTER TYPE "MissionType_new" RENAME TO "MissionType";
DROP TYPE "public"."MissionType_old";
COMMIT;

-- AlterEnum: map the old four tiers onto the new ladder instead of failing on existing rows.
BEGIN;
CREATE TYPE "PrizeRarity_new" AS ENUM ('N', 'R', 'SR', 'SSR', 'UR', 'MUR');
ALTER TABLE "GachaPrize" ALTER COLUMN "rarity" TYPE "PrizeRarity_new" USING (
  CASE "rarity"::text WHEN 'COMMON' THEN 'N' WHEN 'RARE' THEN 'R' WHEN 'EPIC' THEN 'SR' ELSE 'SSR' END
)::"PrizeRarity_new";
ALTER TABLE "FaunaEntry" ALTER COLUMN "rarity" TYPE "PrizeRarity_new" USING (
  CASE "rarity"::text WHEN 'COMMON' THEN 'N' WHEN 'RARE' THEN 'R' WHEN 'EPIC' THEN 'SR' ELSE 'SSR' END
)::"PrizeRarity_new";
ALTER TYPE "PrizeRarity" RENAME TO "PrizeRarity_old";
ALTER TYPE "PrizeRarity_new" RENAME TO "PrizeRarity";
DROP TYPE "public"."PrizeRarity_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Course" DROP CONSTRAINT "Course_categoryId_fkey";
ALTER TABLE "CourseEnrollment" DROP CONSTRAINT "CourseEnrollment_courseId_fkey";
ALTER TABLE "CourseEnrollment" DROP CONSTRAINT "CourseEnrollment_userId_fkey";
ALTER TABLE "CourseModule" DROP CONSTRAINT "CourseModule_courseId_fkey";
ALTER TABLE "CourseProgress" DROP CONSTRAINT "CourseProgress_courseId_fkey";
ALTER TABLE "CourseProgress" DROP CONSTRAINT "CourseProgress_moduleId_fkey";
ALTER TABLE "CourseProgress" DROP CONSTRAINT "CourseProgress_userId_fkey";
ALTER TABLE "CourseReward" DROP CONSTRAINT "CourseReward_courseId_fkey";
ALTER TABLE "CourseReward" DROP CONSTRAINT "CourseReward_userId_fkey";

-- AlterTable
ALTER TABLE "GachaPrize" DROP COLUMN "weight",
ADD COLUMN     "isLastOne" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Journal" ADD COLUMN     "group" TEXT NOT NULL DEFAULT 'Umum';

-- DropTable
DROP TABLE "Course";
DROP TABLE "CourseCategory";
DROP TABLE "CourseEnrollment";
DROP TABLE "CourseModule";
DROP TABLE "CourseProgress";
DROP TABLE "CourseReward";

-- DropEnum
DROP TYPE "CourseLevel";
