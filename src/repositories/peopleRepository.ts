import prisma from "@/database/database";

async function listAll() {
    return prisma.expensePerson.findMany({
        orderBy: { name: "asc" },
        select: {
            id: true,
            name: true,
            userId: true,
        },
    });
}

async function findByName(name: string) {
    return prisma.expensePerson.findUnique({
        where: { name },
    });
}

async function findById(id: number) {
    return prisma.expensePerson.findUnique({
        where: { id },
    });
}

async function create(name: string, userId?: number | null) {
    return prisma.expensePerson.create({
        data: {
            name,
            userId: userId ?? null,
        },
        select: {
            id: true,
            name: true,
            userId: true,
        },
    });
}

async function linkUser(id: number, userId: number | null) {
    return prisma.expensePerson.update({
        where: { id },
        data: { userId },
        select: {
            id: true,
            name: true,
            userId: true,
        },
    });
}

async function listPendingLinkUsers() {
    return prisma.users.findMany({
        where: {
            isAdmin: false,
            linkReviewDismissed: false,
            expensePerson: { none: {} },
        },
        select: {
            id: true,
            name: true,
            email: true,
            cpf: true,
            createdAt: true,
        },
        orderBy: { createdAt: "desc" },
    });
}

async function dismissLinkReview(userId: number) {
    return prisma.users.update({
        where: { id: userId },
        data: { linkReviewDismissed: true },
        select: {
            id: true,
            name: true,
            email: true,
            cpf: true,
            createdAt: true,
        },
    });
}

async function findUserById(userId: number) {
    return prisma.users.findUnique({
        where: { id: userId },
    });
}

export const peopleRepository = {
    listAll,
    findByName,
    findById,
    create,
    linkUser,
    listPendingLinkUsers,
    dismissLinkReview,
    findUserById,
};
