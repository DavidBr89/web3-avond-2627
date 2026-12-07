/*
  Warnings:

  - A unique constraint covering the columns `[userId,eventId]` on the table `registrations` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `registrations` ADD COLUMN `registeredAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- CreateIndex
CREATE UNIQUE INDEX `registrations_userId_eventId_key` ON `registrations`(`userId`, `eventId`);
