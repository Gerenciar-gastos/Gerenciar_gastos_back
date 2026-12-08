import { notFoundError } from "@/erros/notFoundError";
import { ownershipRepository } from "@/repositories/ownershipRepository";
import { CardRepository } from "@/repositories/userRepository/cardRepository";

async function cardPost(name: string, monthId: number) {
    const month = await ownershipRepository.findMonthById(monthId);
    if (!month) {
        throw notFoundError("Mês não encontrado.");
    }

    return CardRepository.cardPost(name, monthId);
}

async function cardDelete(id: number) {
    const card = await ownershipRepository.findCardById(id);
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
