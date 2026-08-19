import { CardService } from "@/service/cardService";
import { Request, Response } from "express";
import httpStatus from "http-status";


async function cardPost(req: Request, res: Response) {
    const { name, monthId } = req.body;
    const { userId } = req;
    const card = await CardService.cardPost(name, monthId, userId);
    res.status(httpStatus.CREATED).send(card);
}

async function cardDelete(req: Request, res: Response) {
    const id = Number(req.params.id);
    const { userId } = req;
    const card = await CardService.cardDelete(id, userId);
    res.status(httpStatus.OK).send(card);
}

export const CardController = {
    cardPost,
    cardDelete,
};
