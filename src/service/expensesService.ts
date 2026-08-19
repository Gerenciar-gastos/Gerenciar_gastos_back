import { notFoundError } from "@/erros/notFoundError";
import { invalidCredentialsError } from "@/erros/invalidCredentialsError";
import { Expense } from "@/protocols";
import { ownershipRepository } from "@/repositories/ownershipRepository";
import { expensesRepository } from "@/repositories/expensesRepository";


async function addexpensesPost(monthId: number, containers: any[], userId: number) {
    const month = await ownershipRepository.findMonthByIdAndUserId(monthId, userId);
    if (!month) {
        throw notFoundError("Mês não encontrado.");
    }

    return expensesRepository.addexpensesPost(monthId, containers);
}

async function deleteExpensesDelete(id: number, userId: number) {
    const expense = await ownershipRepository.findExpenseByIdAndUserId(id, userId);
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

    const card = await ownershipRepository.findCardByIdAndUserId(cardId, userId);
    if (!card) {
        throw notFoundError("Cartão não encontrado.");
    }

    for (const expense of expenses) {
        const existingExpense = await ownershipRepository.findExpenseByIdAndUserId(expense.id, userId);
        if (!existingExpense || existingExpense.cardId !== cardId) {
            throw notFoundError("Despesa não encontrada.");
        }
    }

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
