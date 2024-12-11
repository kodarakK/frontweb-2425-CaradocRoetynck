"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.create = exports.getByUser = exports.getById = exports.getAll = void 0;
const serviceError_1 = __importDefault(require("../core/serviceError"));
const data_1 = require("../data");
const _handleDBErrors_1 = __importDefault(require("./_handleDBErrors"));
const roles_1 = __importDefault(require("../core/roles"));
const getAll = async (userId, roles) => {
    return await data_1.prisma.inschrijving.findMany({
        where: roles.includes(roles_1.default.ADMIN) ? {} : { userId: userId },
        include: {
            User: true,
            Activiteit: true,
        },
    });
};
exports.getAll = getAll;
const getById = async (id, userId, roles) => {
    const extraFilter = roles.includes(roles_1.default.ADMIN) ? {} : { userId: userId };
    const inschrijving = await data_1.prisma.inschrijving.findUnique({
        where: {
            id: id,
            ...extraFilter,
        },
    });
    if (!inschrijving)
        throw serviceError_1.default.notFound('No inschrijving with this id exists');
    return inschrijving;
};
exports.getById = getById;
const getByUser = async (userId) => {
    const insch = await data_1.prisma.inschrijving.findMany({
        where: {
            userId: userId,
        },
    });
    if (!insch)
        throw serviceError_1.default.notFound("No Inschrijving with this userid");
    return insch;
};
exports.getByUser = getByUser;
const create = async ({ activiteitId, userId, datum }) => {
    try {
        return await data_1.prisma.inschrijving.create({
            data: {
                datum: datum,
                User: {
                    connect: {
                        id: Number(userId),
                    },
                },
                Activiteit: {
                    connect: {
                        id: Number(activiteitId),
                    },
                },
            },
        });
    }
    catch (error) {
        throw (0, _handleDBErrors_1.default)(error);
    }
};
exports.create = create;
const updateById = async (id, { activiteit, user, inschrijvingsDatum, userId }) => {
    try {
        return await data_1.prisma.inschrijving.update({
            where: {
                id,
                userId: userId,
            },
            data: {
                datum: inschrijvingsDatum,
                User: {
                    connect: {
                        id: user,
                    },
                },
                Activiteit: {
                    connect: {
                        id: activiteit,
                    },
                },
            },
        });
    }
    catch (error) {
        throw (0, _handleDBErrors_1.default)(error);
    }
};
exports.updateById = updateById;
const deleteById = async (id, userId) => {
    try {
        await data_1.prisma.inschrijving.delete({
            where: {
                id,
                userId: userId,
            },
        });
    }
    catch (error) {
        throw (0, _handleDBErrors_1.default)(error);
    }
};
exports.deleteById = deleteById;
