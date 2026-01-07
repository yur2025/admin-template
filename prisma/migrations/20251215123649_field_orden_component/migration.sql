/*
  Warnings:

  - You are about to drop the column `component_order_home` on the `template_component` table. All the data in the column will be lost.
  - You are about to drop the column `template_settings` on the `template_component` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `template` ADD COLUMN `component_order` JSON NULL;

-- AlterTable
ALTER TABLE `template_component` DROP COLUMN `component_order_home`,
    DROP COLUMN `template_settings`,
    ADD COLUMN `component_settings` JSON NULL;
