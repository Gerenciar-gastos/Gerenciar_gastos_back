import { invalidDataError } from "@/erros/invalidDataError";
import { notFoundError } from "@/erros/notFoundError";
import prisma from "@/database/database";
import { peopleRepository } from "@/repositories/peopleRepository";

async function listPeople() {
    return peopleRepository.listAll();
}

async function createPerson(name: string, userId?: number | null) {
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
        throw invalidDataError("O nome deve ter pelo menos 2 caracteres.");
    }

    if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(trimmedName)) {
        throw invalidDataError("O nome deve conter apenas letras e espaços.");
    }

    const existing = await peopleRepository.findByName(trimmedName);
    if (existing) {
        throw invalidDataError("Já existe uma pessoa com esse nome.");
    }

    if (userId) {
        const user = await prisma.users.findUnique({ where: { id: userId } });
        if (!user) {
            throw notFoundError("Usuário não encontrado para vincular.");
        }

        const alreadyLinked = await prisma.expensePerson.findFirst({
            where: { userId },
        });

        if (alreadyLinked) {
            throw invalidDataError("Este usuário já está vinculado a outra pessoa.");
        }
    }

    return peopleRepository.create(trimmedName, userId);
}

async function linkPersonToUser(personId: number, userId: number | null) {
    const person = await peopleRepository.findById(personId);
    if (!person) {
        throw notFoundError("Pessoa não encontrada.");
    }

    if (userId === null) {
        return peopleRepository.linkUser(personId, null);
    }

    const user = await prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
        throw notFoundError("Usuário não encontrado para vincular.");
    }

    const alreadyLinked = await prisma.expensePerson.findFirst({
        where: {
            userId,
            id: { not: personId },
        },
    });

    if (alreadyLinked) {
        throw invalidDataError("Este usuário já está vinculado a outra pessoa.");
    }

    await prisma.users.update({
        where: { id: userId },
        data: { linkReviewDismissed: true },
    });

    return peopleRepository.linkUser(personId, userId);
}

async function listPendingUsers() {
    return peopleRepository.listPendingLinkUsers();
}

async function dismissPendingUser(userId: number) {
    const user = await peopleRepository.findUserById(userId);

    if (!user || user.isAdmin) {
        throw notFoundError("Usuário não encontrado.");
    }

    const linked = await prisma.expensePerson.findFirst({ where: { userId } });
    if (linked) {
        throw invalidDataError("Este usuário já está vinculado.");
    }

    return peopleRepository.dismissLinkReview(userId);
}

async function linkPendingUser(
    userId: number,
    options: { personId?: number; createAsNew?: boolean }
) {
    const user = await peopleRepository.findUserById(userId);

    if (!user || user.isAdmin) {
        throw notFoundError("Usuário não encontrado.");
    }

    const alreadyLinked = await prisma.expensePerson.findFirst({ where: { userId } });
    if (alreadyLinked) {
        throw invalidDataError("Este usuário já está vinculado.");
    }

    if (options.personId) {
        return linkPersonToUser(options.personId, userId);
    }

    if (options.createAsNew) {
        const existingByName = await peopleRepository.findByName(user.name.trim());
        if (existingByName) {
            throw invalidDataError(
                `Já existe uma pessoa chamada "${user.name}". Vincule a ela em vez de criar outra.`
            );
        }

        await prisma.users.update({
            where: { id: userId },
            data: { linkReviewDismissed: true },
        });

        return peopleRepository.create(user.name.trim(), userId);
    }

    throw invalidDataError("Informe uma pessoa existente ou crie uma nova.");
}

export async function assertValidPersonName(personName: string) {
    const trimmedName = personName.trim();
    const person = await peopleRepository.findByName(trimmedName);

    if (!person) {
        throw invalidDataError("Selecione uma pessoa válida da lista.");
    }

    return person;
}

export const peopleService = {
    listPeople,
    createPerson,
    linkPersonToUser,
    assertValidPersonName,
    listPendingUsers,
    dismissPendingUser,
    linkPendingUser,
};
