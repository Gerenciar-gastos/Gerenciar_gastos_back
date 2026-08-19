import prisma from "@/database/database";

async function findMonthByIdAndUserId(monthId: number, userId: number) {
    return prisma.month.findFirst({
        where: {
            id: monthId,
            userId,
        },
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
    findMonthByIdAndUserId,
    findCardByIdAndUserId,
    findExpenseByIdAndUserId,
};
