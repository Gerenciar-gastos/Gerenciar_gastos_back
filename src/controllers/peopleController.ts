import { peopleService } from "@/service/peopleService";
import { Request, Response } from "express";
import httpStatus from "http-status";

async function listPeople(req: Request, res: Response) {
    const people = await peopleService.listPeople();
    res.status(httpStatus.OK).send(people);
}

async function createPerson(req: Request, res: Response) {
    const { name, userId } = req.body;
    const person = await peopleService.createPerson(name, userId);
    res.status(httpStatus.CREATED).send(person);
}

async function linkPerson(req: Request, res: Response) {
    const id = Number(req.params.id);
    const { userId } = req.body;
    const person = await peopleService.linkPersonToUser(id, userId ?? null);
    res.status(httpStatus.OK).send(person);
}

async function listPendingUsers(req: Request, res: Response) {
    const users = await peopleService.listPendingUsers();
    res.status(httpStatus.OK).send(users);
}

async function dismissPendingUser(req: Request, res: Response) {
    const userId = Number(req.params.userId);
    const user = await peopleService.dismissPendingUser(userId);
    res.status(httpStatus.OK).send(user);
}

async function linkPendingUser(req: Request, res: Response) {
    const userId = Number(req.params.userId);
    const { personId, createAsNew } = req.body;
    const person = await peopleService.linkPendingUser(userId, { personId, createAsNew });
    res.status(httpStatus.OK).send(person);
}

export const peopleController = {
    listPeople,
    createPerson,
    linkPerson,
    listPendingUsers,
    dismissPendingUser,
    linkPendingUser,
};
