/*
  Warnings:

  - Added the required column `passwordHash` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roles` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `users` ADD COLUMN `passwordHash` VARCHAR(255) NOT NULL,
    ADD COLUMN `roles` JSON NOT NULL,
    MODIFY `email` VARCHAR(255) NOT NULL;

-- RenameIndex
ALTER TABLE `users` RENAME INDEX `users_email_key` TO `idx_user_email_unique`;
