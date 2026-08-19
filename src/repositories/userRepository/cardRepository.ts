import prisma from "@/database/database";


async function cardPost(name: string, monthId: number) {
    return prisma.card.create({
        data: {
            name,
            month: {
                connect: { id: monthId },
            },
        },
    });
}

async function cardDelete(id: number) {
    await prisma.card.delete({
        where: {
            id,
        },
    });
}

export const CardRepository = {
    cardPost,
    cardDelete,
};
