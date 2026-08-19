import { notFoundError } from "@/erros/notFoundError";
import { ownershipRepository } from "@/repositories/ownershipRepository";
import { CardRepository } from "@/repositories/userRepository/cardRepository";


async function cardPost(name: string, monthId: number, userId: number) {
    const month = await ownershipRepository.findMonthByIdAndUserId(monthId, userId);
    if (!month) {
        throw notFoundError("Mês não encontrado.");
    }

    return CardRepository.cardPost(name, monthId);
}

async function cardDelete(id: number, userId: number) {
    const card = await ownershipRepository.findCardByIdAndUserId(id, userId);
    if (!card) {
        throw notFoundError("Cartão não encontrado.");
    }

    await CardRepository.cardDelete(id);
    return { id };
}

export const CardService = {
    cardPost,
    cardDelete,
};
