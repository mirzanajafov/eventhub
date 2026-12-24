/*
  Warnings:

  - You are about to drop the column `category` on the `events` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "event_categories" DROP CONSTRAINT "event_categories_event_id_fkey";

-- AlterTable
ALTER TABLE "events" DROP COLUMN "category";

-- AddForeignKey
ALTER TABLE "event_categories" ADD CONSTRAINT "event_categories_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
