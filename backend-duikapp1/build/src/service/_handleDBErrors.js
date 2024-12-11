"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const serviceError_1 = __importDefault(require("../core/serviceError"));
const handleDBError = (error) => {
    const { code = '', message } = error;
    if (code === 'P2002') {
        switch (true) {
            default:
                throw serviceError_1.default.validationFailed('This item already exists');
        }
    }
    if (code === 'P2025') {
        switch (true) {
            case message.includes('user'):
                throw serviceError_1.default.notFound('No user with this id exists');
        }
    }
    if (code === 'P2003') {
        switch (true) {
            case message.includes('user_id'):
                throw serviceError_1.default.conflict('This user does not exist or is still linked to transactions');
        }
    }
    throw error;
};
exports.default = handleDBError;
