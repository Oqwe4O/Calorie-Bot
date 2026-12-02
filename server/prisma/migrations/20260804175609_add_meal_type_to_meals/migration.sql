/*
  Warnings:

  - Added the required column `neal_type` to the `meals` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "meals" ADD COLUMN     "neal_type" VARCHAR NOT NULL;
