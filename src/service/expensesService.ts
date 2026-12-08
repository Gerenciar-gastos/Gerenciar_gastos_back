import { notFoundError } from "@/erros/notFoundError";
import { invalidCredentialsError } from "@/erros/invalidCredentialsError";
import { unauthorizedType } from "@/erros/unauthorizedRrror";
import prisma from "@/database/database";
import { Expense } from "@/protocols";
import { ownershipRepository } from "@/repositories/ownershipRepository";
import { expensesRepository } from "@/repositories/expensesRepository";
import { peopleService } from "@/service/peopleService";

async function validateExpensePeople(containers: any[]) {
    for (const container of containers) {
        for (const entry of container.entries ?? []) {
            await peopleService.assertValidPersonName(entry.person);
        }
    }
}

async function validateExpensePeopleList(expenses: Expense[], newExpenses: { person: string }[]) {
    for (const expense of expenses) {
        await peopleService.assertValidPersonName(expense.person);
    }

    for (const expense of newExpenses) {
        await peopleService.assertValidPersonName(expense.person);
    }
}

async function addexpensesPost(monthId: number, containers: any[], userId: number) {
    const month = await ownershipRepository.findMonthById(monthId);
    if (!month) {
        throw notFoundError("Mês não encontrado.");
    }

    await validateExpensePeople(containers);

    return expensesRepository.addexpensesPost(monthId, containers);
}

async function deleteExpensesDelete(id: number) {
    const expense = await ownershipRepository.findExpenseById(id);
    if (!expense) {
        throw notFoundError("Despesa não encontrada.");
    }

    return expensesRepository.deleteExpensesDelete(id);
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
    cardId: number,
    userId: number
) {
    const hasChanges = expenses.length > 0 || newExpenses.length > 0 || !!newCardName;
    if (!hasChanges) {
        throw invalidCredentialsError("Nenhuma despesa fornecida para atualização.");
    }

    const user = await prisma.users.findUnique({
        where: { id: userId },
        select: { isAdmin: true },
    });

    if (newCardName && !user?.isAdmin) {
        throw unauthorizedType("Apenas administradores podem renomear cartões.");
    }

    const card = await ownershipRepository.findCardById(cardId);
    if (!card) {
        throw notFoundError("Cartão não encontrado.");
    }

    for (const expense of expenses) {
        const existingExpense = await ownershipRepository.findExpenseById(expense.id);
        if (!existingExpense || existingExpense.cardId !== cardId) {
            throw notFoundError("Despesa não encontrada.");
        }
    }

    await validateExpensePeopleList(expenses, newExpenses);

    return expensesRepository.updateExpesesPut(
        expenses,
        newExpenses,
        newCardName,
        cardId
    );
}

export const expensesService = {
    addexpensesPost,
    deleteExpensesDelete,
    updateExpesesPut,
};
