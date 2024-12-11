"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getByItem = exports.getByUser = exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const data_1 = require("../data");
const getAll = async () => {
    const ontlening = await data_1.prisma.ontlening.findMany({
        include: {
            User: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true,
                },
            },
            Item: true,
        },
    });
    return ontlening;
};
exports.getAll = getAll;
const getById = async (id) => {
    const activiteit = await data_1.prisma.ontlening.findUnique({
        where: {
            id: id,
        },
        relationLoadStrategy: 'join',
        include: {
            User: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true,
                },
            },
            Item: true,
        },
    });
    if (!activiteit) {
        throw new Error('Activiteit not found');
    }
    return {
        endDate: activiteit?.endDate,
        itemId: activiteit?.Item.id,
        startDate: activiteit?.endDate,
        userId: activiteit?.User.id,
    };
};
exports.getById = getById;
const create = async ({ id, idItem, idUser, vanDate, totDate }) => {
    const existingItem = await data_1.prisma.item.findUnique({ where: { id: idItem } });
    const existingUser = await data_1.prisma.user.findUnique({ where: { id: idUser } });
    const existingLening = await data_1.prisma.ontlening.findUnique({ where: { id: id } });
    if (existingLening)
        throw new Error('Lening exists');
    if (!existingItem) {
        throw new Error('Item not found');
    }
    if (!existingUser) {
        throw new Error('User not found');
    }
    const ontlening = await data_1.prisma.ontlening.create({
        data: {
            User: {
                connect: {
                    id: idUser,
                },
            },
            Item: {
                connect: {
                    id: idItem,
                },
            },
            startDate: vanDate,
            endDate: totDate,
        },
    });
    return ontlening;
};
exports.create = create;
const updateById = async (id, { user, item, vanDate, totDate }) => {
    return await data_1.prisma.ontlening.update({
        where: {
            id,
        },
        data: {
            User: {
                connect: {
                    id: user,
                },
            },
            Item: {
                connect: {
                    id: item,
                },
            },
            startDate: vanDate,
            endDate: totDate,
        },
    });
};
exports.updateById = updateById;
const deleteById = (id) => {
    return data_1.prisma.ontlening.delete({
        where: {
            id,
        },
    });
};
exports.deleteById = deleteById;
const getByUser = async (id) => {
    return await data_1.prisma.ontlening.findMany({
        where: {
            userId: id,
        },
    });
};
exports.getByUser = getByUser;
const getByItem = (id) => {
    return data_1.prisma.ontlening.findMany({
        where: {
            itemId: id,
        },
    });
};
exports.getByItem = getByItem;
