import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("1234", 12);

  const admin = await prisma.users.upsert({
    where: { email: "moniquejp16@gmail.com" },
    update: {
      isAdmin: true,
      cpf: "101.623.066-44",
      name: "Monique",
      password: passwordHash,
    },
    create: {
      email: "moniquejp16@gmail.com",
      cpf: "101.623.066-44",
      password: passwordHash,
      name: "Monique",
      isAdmin: true,
    },
  });

  await prisma.expensePerson.upsert({
    where: { name: "Monique" },
    update: { userId: admin.id },
    create: { name: "Monique", userId: admin.id },
  });

  console.log("Admin criado/atualizado:", admin.email, "| isAdmin:", admin.isAdmin);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
