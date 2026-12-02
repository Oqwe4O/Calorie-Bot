/*
  Warnings:

  - You are about to drop the column `neal_type` on the `meals` table. All the data in the column will be lost.
  - Added the required column `meal_type` to the `meals` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "meals" DROP COLUMN "neal_type",
ADD COLUMN     "meal_type" VARCHAR NOT NULL;
