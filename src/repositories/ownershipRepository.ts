import prisma from "@/database/database";

async function findMonthById(monthId: number) {
    return prisma.month.findUnique({
        where: { id: monthId },
    });
}

async function findMonthByIdAndUserId(monthId: number, userId: number) {
    return prisma.month.findFirst({
        where: {
            id: monthId,
            userId,
        },
    });
}

async function findCardById(cardId: number) {
    return prisma.card.findUnique({
        where: { id: cardId },
    });
}

async function findCardByIdAndUserId(cardId: number, userId: number) {
    return prisma.card.findFirst({
        where: {
            id: cardId,
            month: {
                userId,
            },
        },
    });
}

async function findExpenseById(expenseId: number) {
    return prisma.expense.findUnique({
        where: { id: expenseId },
    });
}

async function findExpenseByIdAndUserId(expenseId: number, userId: number) {
    return prisma.expense.findFirst({
        where: {
            id: expenseId,
            card: {
                month: {
                    userId,
                },
            },
        },
    });
}

export const ownershipRepository = {
    findMonthById,
    findMonthByIdAndUserId,
    findCardById,
    findCardByIdAndUserId,
    findExpenseById,
    findExpenseByIdAndUserId,
};
