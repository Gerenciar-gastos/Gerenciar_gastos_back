-- CreateTable
CREATE TABLE "expense_person" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "userId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "expense_person_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "expense" ADD COLUMN "personId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "expense_person_name_key" ON "expense_person"("name");

-- AddForeignKey
ALTER TABLE "expense_person" ADD CONSTRAINT "expense_person_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expense" ADD CONSTRAINT "expense_personId_fkey" FOREIGN KEY ("personId") REFERENCES "expense_person"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Seed initial people
INSERT INTO "expense_person" ("name", "updatedAt")
VALUES
    ('Monique', CURRENT_TIMESTAMP),
    ('Lauro', CURRENT_TIMESTAMP),
    ('Sheure', CURRENT_TIMESTAMP),
    ('Senira', CURRENT_TIMESTAMP),
    ('Patrick', CURRENT_TIMESTAMP),
    ('Gerson', CURRENT_TIMESTAMP),
    ('Juliele', CURRENT_TIMESTAMP),
    ('Lucimar', CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

-- Link existing expenses to people by name
UPDATE "expense" AS e
SET "personId" = ep."id"
FROM "expense_person" AS ep
WHERE e."person" = ep."name" AND e."personId" IS NULL;
