-- AlterTable
ALTER TABLE "users" ADD COLUMN "linkReviewDismissed" BOOLEAN NOT NULL DEFAULT false;

-- Usuários já existentes não devem aparecer como notificação pendente
UPDATE "users" SET "linkReviewDismissed" = true WHERE "isAdmin" = false;
