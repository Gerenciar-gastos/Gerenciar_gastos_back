import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

const ADMIN_EMAIL = "moniquejp16@gmail.com";
const ADMIN_CPF = "101.623.066-44";
const ADMIN_PASSWORD = "1234";
const ADMIN_NAME = "Monique";

async function seedAdmin() {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

  await prisma.users.upsert({
    where: { email: ADMIN_EMAIL },
    update: {
      isAdmin: true,
      cpf: ADMIN_CPF,
      name: ADMIN_NAME,
    },
    create: {
      email: ADMIN_EMAIL,
      cpf: ADMIN_CPF,
      password: passwordHash,
      name: ADMIN_NAME,
      isAdmin: true,
    },
  });
}

async function main() {
  await seedAdmin();

  await prisma.users.createMany({
    data: [
      {
        email: "m@gmail.com",
        cpf: "555.555.555-57",
        password: "$2b$12$RBPyrSMsrg30WlriZcmfheYQkZ/jC0xwx4S2zEv6MqbFuV1T9jDAu",
        name: "Monique",
      },
      {
        email: "m2@gmail.com",
        cpf: "555.555.555-55",
        password: "$2b$12$RBPyrSMsrg30WlriZcmfheYQkZ/jC0xwx4S2zEv6MqbFuV1T9jDAu",
        name: "Andressa",
      },
      {
        email: "m3@gmail.com",
        cpf: "555.555.555-54",
        password: "$2b$12$RBPyrSMsrg30WlriZcmfheYQkZ/jC0xwx4S2zEv6MqbFuV1T9jDAu",
        name: "Patrick",
      },
    ],
    skipDuplicates: true,
  });

  const user = await prisma.users.upsert({
    where: { email: "usuario1@email.com" },
    update: {},
    create: {
      email: "usuario1@email.com",
      cpf: "123.456.789-00",
      password: "$2b$12$RBPyrSMsrg30WlriZcmfheYQkZ/jC0xwx4S2zEv6MqbFuV1T9jDAu",
      name: "Usuário Teste 1",
    },
  });

  await prisma.session.createMany({
    data: [
      {
        userId: user.id,
        token: "token_usuario_1",
      },
    ],
    skipDuplicates: true,
  });

  const admin = await prisma.users.findUnique({
    where: { email: ADMIN_EMAIL },
  });

  const monthOwnerId = admin?.id ?? user.id;

  await prisma.month.createMany({
    data: [
      { name: "Janeiro", totalFunds: 5000.0, totalSpent: 1200.0, userId: monthOwnerId },
      { name: "Fevereiro", totalFunds: 6000.0, totalSpent: 900.0, userId: monthOwnerId },
    ],
    skipDuplicates: true,
  });

  const months = await prisma.month.findMany({ where: { userId: monthOwnerId } });

  for (const month of months) {
    const existingCard = await prisma.card.findFirst({
      where: { monthId: month.id },
    });

    if (existingCard) {
      continue;
    }

    const card = await prisma.card.create({
      data: {
        name: month.name === "Janeiro" ? "Cartão Visa" : "Cartão Mastercard",
        monthId: month.id,
      },
    });

    const expenses =
      month.name === "Janeiro"
        ? [
            { name: "Supermercado", person: "Monique", value: 300.0, cardId: card.id },
            { name: "Combustível", person: "Monique", value: 200.0, cardId: card.id },
          ]
        : [
            { name: "Cinema", person: "Monique", value: 100.0, cardId: card.id },
            { name: "Restaurante", person: "Monique", value: 250.0, cardId: card.id },
          ];

    await prisma.expense.createMany({
      data: expenses,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Erro ao executar o seed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
