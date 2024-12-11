"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const data_1 = require("../data");
const getAll = async () => {
    return await data_1.prisma.activiteit.findMany();
};
exports.getAll = getAll;
const getById = async (id) => {
    return await data_1.prisma.activiteit.findUnique({
        where: {
            id: id,
        },
    });
};
exports.getById = getById;
const create = async ({ naam, type, beschrijving, datum, plaats, aantalPlaatsen, isJeugd, }) => {
    return await data_1.prisma.activiteit.create({
        data: {
            type: type,
            naam: naam,
            beschrijving: beschrijving,
            datum: datum,
            plaats: plaats,
            aantalPlaatsen: aantalPlaatsen,
            isJeugd: isJeugd,
        },
    });
};
exports.create = create;
const updateById = (id, { naam, beschrijving, datum, plaats, aantalPlaatsen, isJeugd }) => {
    return data_1.prisma.activiteit.update({
        where: {
            id,
        },
        data: {
            naam: naam,
            beschrijving: beschrijving,
            datum: datum,
            plaats: plaats,
            aantalPlaatsen: Number(aantalPlaatsen),
            isJeugd: isJeugd,
        },
    });
};
exports.updateById = updateById;
const deleteById = async (id) => {
    await data_1.prisma.activiteit.delete({
        where: {
            id,
        },
    });
};
exports.deleteById = deleteById;
