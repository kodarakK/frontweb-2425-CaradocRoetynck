"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteById = exports.updateById = exports.create = exports.getById = exports.getAll = void 0;
const serviceError_1 = __importDefault(require("../core/serviceError"));
const index_1 = require("../data/index");
const getAll = async () => {
    return await index_1.prisma.item.findMany();
};
exports.getAll = getAll;
const getById = async (id) => {
    const item = await index_1.prisma.item.findUnique({
        where: {
            id: id,
        },
    });
    if (!item)
        throw serviceError_1.default.notFound("item is not found");
    return item;
};
exports.getById = getById;
const create = async ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }) => {
    const existingItem = await index_1.prisma.item.findUnique({ where: { id: id } });
    if (existingItem)
        throw new Error('Item exists');
    const newItem = {
        type,
        maat,
        liter,
        druk,
        isNitrox,
        isJeugd,
        isOctopus,
    };
    await index_1.prisma.item.create({ data: newItem });
    return newItem;
};
exports.create = create;
const updateById = async (id, { type, maat, liter, druk, isNitrox, isJeugd, isOctopus }) => {
    const item = await index_1.prisma.item.findUnique({
        where: {
            id: id,
        },
    });
    if (!item) {
        throw new Error('Item not found');
    }
    const updatedItem = {
        id: id || item.id,
        type: type || item.type,
        maat: maat || item.maat,
        liter: liter || item.liter,
        druk: druk || item.druk,
        isNitrox: isNitrox || item.isNitrox,
        isJeugd: isJeugd || item.isJeugd,
        isOctopus: isOctopus || item.isOctopus,
    };
    return await index_1.prisma.item.update({
        where: {
            id: id,
        }, data: updatedItem,
    });
};
exports.updateById = updateById;
const deleteById = async (id) => {
    (await index_1.prisma.item.delete({ where: { id: Number(id) } }));
};
exports.deleteById = deleteById;
