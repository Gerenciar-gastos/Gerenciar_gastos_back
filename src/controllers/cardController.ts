import { CardService } from "@/service/cardService";
import { Request, Response } from "express";
import httpStatus from "http-status";


async function cardPost(req: Request, res: Response) {
    const { name, monthId } = req.body;
    const card = await CardService.cardPost(name, monthId);
    res.status(httpStatus.CREATED).send(card);
}

async function cardDelete(req: Request, res: Response) {
    const id = Number(req.params.id);
    const card = await CardService.cardDelete(id);
    res.status(httpStatus.OK).send(card);
}

export const CardController = {
    cardPost,
    cardDelete,
};
