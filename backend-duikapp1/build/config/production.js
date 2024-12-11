"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    cors: {
        origins: ['https://ccr-frontend-website.onrender.com', 'https://ccr-duikapp-api.onrender.com']
    },
    auth: {
        jwt: {
            expirationInterval: 60 * 60,
        },
    },
};
