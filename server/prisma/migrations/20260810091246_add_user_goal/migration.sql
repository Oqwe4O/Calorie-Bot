/*
  Warnings:

  - Added the required column `goal` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "users" ADD COLUMN     "goal" VARCHAR NOT NULL;
