import prisma from "@/database/database";
import { Expense } from "@/protocols";
import { peopleRepository } from "@/repositories/peopleRepository";

async function resolvePerson(personName: string) {
    const person = await peopleRepository.findByName(personName.trim());
    return {
        person: personName.trim(),
        personId: person?.id ?? null,
    };
}

async function addexpensesPost(monthId: number, containers: any[]) {
    const createdCards = [];

    for (const cardData of containers) {
        const card = await prisma.card.create({
            data: {
                name: cardData.nameCard,
                monthId,
            },
        });

        const createdExpenses = [];

        if (cardData.entries && cardData.entries.length > 0) {
            for (const expenseData of cardData.entries) {
                const personData = await resolvePerson(expenseData.person);
                const expense = await prisma.expense.create({
                    data: {
                        person: personData.person,
                        personId: personData.personId,
                        name: expenseData.name,
                        value: expenseData.value,
                        cardId: card.id,
                    },
                });
                createdExpenses.push(expense);
            }
        }

        createdCards.push({
            card,
            expenses: createdExpenses,
        });
    }

    return createdCards;
}

async function deleteExpensesDelete(id: number) {
    return prisma.expense.deleteMany({
        where: {
            id,
        },
    });
}

type NewExpenseInput = {
    name: string;
    value: number;
    person: string;
};

async function updateExpesesPut(
    expenses: Expense[],
    newExpenses: NewExpenseInput[],
    newCardName: string | null,
    cardId: number
) {
    if (newCardName) {
        await prisma.card.update({
            where: {
                id: cardId,
            },
            data: {
                name: newCardName,
            },
        });
    }

    const updatedExpenses = await Promise.all(
        expenses.map(async (expense) => {
            const personData = await resolvePerson(expense.person);
            return prisma.expense.update({
                where: {
                    id: expense.id,
                },
                data: {
                    value: Number(expense.value),
                    name: expense.name,
                    person: personData.person,
                    personId: personData.personId,
                },
            });
        })
    );

    const createdExpenses = await Promise.all(
        newExpenses.map(async (expense) => {
            const personData = await resolvePerson(expense.person);
            return prisma.expense.create({
                data: {
                    name: expense.name,
                    value: Number(expense.value),
                    person: personData.person,
                    personId: personData.personId,
                    cardId,
                },
            });
        })
    );

    return [...updatedExpenses, ...createdExpenses];
}

export const expensesRepository = {
    addexpensesPost,
    deleteExpensesDelete,
    updateExpesesPut,
};
