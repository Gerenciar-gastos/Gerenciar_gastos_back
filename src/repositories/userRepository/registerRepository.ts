import prisma from "@/database/database";

async function registerPost(name: string, hashedPassword: string, cpf: string, email: string) {
    return prisma.users.create({
        data: {
            name,
            password: hashedPassword,
            cpf,
            email,
        },
        select: {
            id: true,
            name: true,
            email: true,
            cpf: true,
            createdAt: true,
            updatedAt: true,
        },
    });
}

async function searchingEmail(email: string) {
    const result = await prisma.users.findUnique({
        where: {
            email
        },
    });
    return result
}

async function searchingCpf(cpf: string) {
    const result = await prisma.users.findUnique({
        where: {
            cpf
        },
    });
    return result
}

export const registerRepository = {
    registerPost,
    searchingEmail,
    searchingCpf
};